import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { L, SEGMENTS, SegmentGeometry, segCenter, rawOrFinishedRadius } from "./profile";
import { stageStore, labelStore } from "../lib/scrollStore";
import { prefersReducedMotion } from "../lib/useReducedMotion";

/* ---------- scroll keyframes (desktop) ---------- */
type K = { p: number; x: number; y: number; ry: number; rz: number; s: number; cz: number; ex: number; cut: number };
const KEYS: K[] = [
  { p: 0.0, x: 2.5, y: 0.1, ry: -0.35, rz: 0.1, s: 0.8, cz: 15, ex: 0, cut: 1 },
  { p: 0.1, x: 2.5, y: 0.1, ry: 0.05, rz: 0.1, s: 0.8, cz: 15, ex: 0, cut: 1 },
  { p: 0.26, x: 2.5, y: 0.1, ry: 0.35, rz: 0.06, s: 0.84, cz: 14.5, ex: 0, cut: 1 },
  { p: 0.32, x: 2.5, y: 0.15, ry: 0.25, rz: 0.0, s: 0.86, cz: 14, ex: 0, cut: 0 },
  { p: 0.45, x: 2.5, y: 0.15, ry: 0.2, rz: 0.0, s: 0.86, cz: 14, ex: 0, cut: 0 },
  { p: 0.62, x: 2.5, y: 0.15, ry: 0.0, rz: 0.0, s: 0.88, cz: 13.4, ex: 0, cut: 1 },
  { p: 0.68, x: 2.5, y: 0.15, ry: 0.0, rz: 0.0, s: 0.88, cz: 13.6, ex: 0, cut: 1 },
  { p: 0.78, x: 0.0, y: 0.45, ry: -0.2, rz: 0.0, s: 0.86, cz: 16.5, ex: 1, cut: 1 },
  { p: 0.9, x: 0.0, y: 0.45, ry: -0.2, rz: 0.0, s: 0.86, cz: 16.5, ex: 1, cut: 1 },
  { p: 0.96, x: 2.5, y: 0.1, ry: 0.5, rz: 0.06, s: 0.8, cz: 15, ex: 0, cut: 1 },
  { p: 1.0, x: 2.5, y: 0.1, ry: 0.6, rz: 0.06, s: 0.8, cz: 15, ex: 0, cut: 1 },
];
const ss = (t: number) => t * t * (3 - 2 * t);
function sample(p: number): K {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const t = ss(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
  const o = {} as K;
  (Object.keys(a) as (keyof K)[]).forEach((k) => (o[k] = a[k] + (b[k] - a[k]) * t));
  return o;
}
const damp = (a: number, b: number, lambda: number, dt: number) => a + (b - a) * (1 - Math.exp(-lambda * dt));

/* ---------- procedural tool-mark texture ---------- */
function makeMarks() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 8;
  const g = c.getContext("2d")!;
  for (let x = 0; x < c.width; x++) {
    const v = 150 + Math.random() * 90 + Math.sin(x * 0.9) * 12;
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(x, 0, 1, c.height);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 1);
  tex.anisotropy = 8;
  return tex;
}
function makeSpark() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.25, "rgba(255,190,110,0.9)");
  gr.addColorStop(1, "rgba(255,90,10,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const NSPARK = 420;

function Rig({ mobile, rtl }: { mobile: boolean; rtl: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const segGroups = useRef<(THREE.Group | null)[]>([]);
  const segMeshes = useRef<(THREE.Mesh | null)[]>([]);
  const tool = useRef<THREE.Group>(null!);
  const sparks = useRef<THREE.Points>(null!);
  const { camera, size } = useThree();

  const marks = useMemo(() => makeMarks(), []);
  const sparkTex = useMemo(() => makeSpark(), []);
  const segs = useMemo(
    () => SEGMENTS.map((d) => new SegmentGeometry(d, mobile ? Math.round(d.radial * 0.66) : d.radial)),
    [mobile],
  );
  useEffect(() => () => segs.forEach((s) => s.dispose()), [segs]);

  const sp = useRef({
    spin: 0, spinSpeed: 0.5, intro: prefersReducedMotion() ? 1 : 0, t0: performance.now(), cut: 1, prevCut: 1, cutSpeed: 0,
    toolVis: 0, camX: 0, camY: 0,
    pos: new Float32Array(NSPARK * 3), vel: new Float32Array(NSPARK * 3), life: new Float32Array(NSPARK), next: 0,
  });
  const sparkGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(sp.current.pos, 3));
    g.setAttribute("alpha", new THREE.BufferAttribute(new Float32Array(NSPARK), 1));
    return g;
  }, []);
  useEffect(() => { sp.current.pos.fill(9999); }, []);

  const v = useMemo(() => ({ w: new THREE.Vector3(), l: new THREE.Vector3() }), []);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const S = sp.current;
    const reduced = prefersReducedMotion();

    // intro (cut animation on load), on the real clock so a slow GPU still finishes
    if (S.intro < 1) {
      const el = (performance.now() - S.t0) / 1000;
      S.intro = Math.min(1, Math.max(0, (el - 0.5) / 3.4));
      if (S.intro >= 1) stageStore.ready = true;
    }
    const introEase = S.intro < 0.5 ? 2 * S.intro * S.intro : 1 - Math.pow(-2 * S.intro + 2, 2) / 2;

    const k = sample(stageStore.p);
    const dirn = rtl ? -1 : 1;
    const mx = mobile ? -0.7 * k.ex : k.x * dirn;
    const my = mobile ? k.y + 2.0 - 0.45 * k.ex : k.y;
    const sc = mobile ? k.s * 0.46 + (0.38 - k.s * 0.46) * k.ex : k.s;

    // cut state
    const cutTarget = Math.min(introEase, k.cut);
    S.cut = cutTarget;
    const dCut = (S.cut - S.prevCut) / Math.max(dt, 0.001);
    S.prevCut = S.cut;
    S.cutSpeed = damp(S.cutSpeed, Math.abs(dCut), 14, dt);
    const forward = dCut > 0.01;
    const cutting = S.cutSpeed > 0.02 && S.cut > 0.005 && S.cut < 0.995;
    S.toolVis = damp(S.toolVis, cutting ? 1 : 0, 10, dt);

    // spin
    const targetSpin = cutting ? 7 : 0.55 + stageStore.velocity * 6;
    S.spinSpeed = damp(S.spinSpeed, targetSpin, 3, dt);
    S.spin += S.spinSpeed * dt;

    // part transform
    const g = group.current;
    const px = state.pointer.x, py = state.pointer.y;
    g.position.set(mx, my + Math.sin(state.clock.elapsedTime * 0.8) * 0.03, 0);
    g.rotation.y = damp(g.rotation.y, k.ry * dirn + px * 0.18, 3, dt);
    g.rotation.z = damp(g.rotation.z, (mobile ? k.rz + (-Math.PI / 2 - k.rz) * k.ex : k.rz) + py * 0.04, 3, dt);
    g.rotation.x = 0;
    g.scale.setScalar(sc);

    // camera
    camera.position.x = damp(camera.position.x, px * 0.35, 2, dt);
    camera.position.y = damp(camera.position.y, 0.55 + py * 0.15, 2, dt);
    camera.position.z = mobile ? k.cz * 1.12 : k.cz;
    camera.lookAt(0, 0, 0);

    // geometry updates + explode
    const uTool = L + 0.12 - S.cut * (L + 0.24);
    segs.forEach((s, i) => {
      s.update(uTool);
      const def = SEGMENTS[i];
      const sg = segGroups.current[i];
      if (sg) {
        sg.position.x = (segCenter(def) - L / 2) * (mobile ? 0.9 : 0.72) * k.ex;
        sg.position.y = Math.sin(i * 1.7) * 0.12 * k.ex;
        sg.rotation.z = Math.sin(i * 2.3) * 0.05 * k.ex;
      }
      const m = segMeshes.current[i];
      if (m) m.rotation.x = S.spin;
      if (sg) {
        sg.updateWorldMatrix(true, false);
        v.l.set(segCenter(def) - L / 2, mobile ? 2.7 : 1.5, 0);
        sg.localToWorld(v.l);
        v.l.project(camera);
        labelStore[i].x = ((v.l.x + 1) / 2) * size.width;
        labelStore[i].y = ((1 - v.l.y) / 2) * size.height;
        labelStore[i].o = Math.max(0, (k.ex - 0.6) / 0.4);
      }
    });

    // tool
    const T = tool.current;
    if (T) {
      const xLocal = uTool - L / 2;
      const r = rawOrFinishedRadius(uTool, uTool);
      T.position.set(xLocal, r, 0);
      T.scale.setScalar(Math.max(0.0001, S.toolVis));
      T.visible = S.toolVis > 0.02;
    }

    // sparks
    const P = S.pos, V = S.vel, Lf = S.life;
    if (cutting && forward && S.toolVis > 0.4) {
      const n = Math.min(14, Math.round(4 + S.cutSpeed * 10));
      v.l.set(uTool - L / 2, rawOrFinishedRadius(uTool, uTool), 0);
      g.updateMatrixWorld();
      v.w.copy(v.l).applyMatrix4(g.matrixWorld);
      for (let i = 0; i < n; i++) {
        const j = S.next; S.next = (S.next + 1) % NSPARK;
        P[j * 3] = v.w.x + (Math.random() - 0.5) * 0.06;
        P[j * 3 + 1] = v.w.y + 0.02;
        P[j * 3 + 2] = v.w.z;
        V[j * 3] = (Math.random() - 0.5) * 1.6 - 0.4;
        V[j * 3 + 1] = 0.8 + Math.random() * 2.0;
        V[j * 3 + 2] = 1.2 + Math.random() * 2.8;
        Lf[j] = 0.45 + Math.random() * 0.7;
      }
    }
    const A = sparkGeo.attributes.alpha.array as Float32Array;
    for (let i = 0; i < NSPARK; i++) {
      if (Lf[i] > 0) {
        Lf[i] -= dt;
        V[i * 3 + 1] -= 7.5 * dt;
        P[i * 3] += V[i * 3] * dt; P[i * 3 + 1] += V[i * 3 + 1] * dt; P[i * 3 + 2] += V[i * 3 + 2] * dt;
        A[i] = Math.max(0, Lf[i]) * 1.6;
        if (Lf[i] <= 0) { P[i * 3 + 1] = 9999; A[i] = 0; }
      }
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkGeo.attributes.alpha.needsUpdate = true;
  });

  return (
    <>
      <group ref={group}>
        {segs.map((s, i) => (
          <group key={SEGMENTS[i].id} ref={(el) => { segGroups.current[i] = el; }}>
            <mesh ref={(el) => { segMeshes.current[i] = el; }} geometry={s.geometry} frustumCulled={false}>
              <meshPhysicalMaterial
                vertexColors
                metalness={1}
                roughness={0.34}
                roughnessMap={marks}
                bumpMap={marks}
                bumpScale={0.35}
                envMapIntensity={1.7}
                clearcoat={0.15}
                clearcoatRoughness={0.4}
              />
            </mesh>
          </group>
        ))}

        {/* cutting tool */}
        <group ref={tool} visible={false}>
          <mesh position={[0.32, 0.62, 0]}>
            <boxGeometry args={[0.9, 0.9, 0.5]} />
            <meshStandardMaterial color="#4a4f58" metalness={0.95} roughness={0.28} envMapIntensity={1.4} />
          </mesh>
          <mesh position={[0.02, 0.12, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.22, 0.22, 0.36]} />
            <meshStandardMaterial color="#9aa1ad" metalness={1} roughness={0.18} envMapIntensity={1.6} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color={[7, 2.4, 0.6]} toneMapped={false} />
          </mesh>
        </group>
      </group>

      <points ref={sparks} geometry={sparkGeo} frustumCulled={false}>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={{ map: { value: sparkTex }, size: { value: mobile ? 26 : 34 } }}
          vertexShader={`attribute float alpha; varying float vA; uniform float size;
            void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
            gl_PointSize = size * (6.0 / -mv.z) * min(alpha,1.0) + 1.0; gl_Position = projectionMatrix * mv; }`}
          fragmentShader={`uniform sampler2D map; varying float vA;
            void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = vec4(c.rgb * vec3(3.0,1.6,0.6), c.a * clamp(vA,0.0,1.0)); }`}
        />
      </points>
    </>
  );
}

function useBlackEnv() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 2;
    const g = c.getContext("2d")!;
    g.fillStyle = "#000"; g.fillRect(0, 0, 2, 2);
    const t = new THREE.CubeTexture([c, c, c, c, c, c]);
    t.needsUpdate = true;
    return t;
  }, []);
}

export default function Scene({ mobile, active = true, rtl = false }: { mobile: boolean; active?: boolean; rtl?: boolean }) {
  const blackEnv = useBlackEnv();
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, mobile ? 1.5 : 1.75]}
      camera={{ position: [0, 0.55, 15], fov: 26, near: 0.1, far: 80 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#06070a"]} />
      <fog attach="fog" args={["#06070a", 15, 32]} />
      <Environment resolution={512} frames={1}>
        <color attach="background" args={["#23262c"]} />
        <Lightformer form="rect" intensity={9} position={[0, 6, -3]} scale={[22, 3, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={6} position={[0, 2, 7]} scale={[20, 1.1, 1]} />
        <Lightformer form="rect" intensity={4} position={[0, -1.2, 7]} scale={[20, 0.6, 1]} />
        <Lightformer form="rect" intensity={5} color="#ff7a2a" position={[9, 0.5, -1]} scale={[2.4, 9, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color="#9fc4ff" position={[-9, 1, 1]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.5} position={[0, 3.5, 4]} scale={[24, 0.5, 1]} rotation-x={-0.5} />
      </Environment>
      <ambientLight intensity={0.15} />
      <spotLight position={[3, 7, 4]} angle={0.5} penumbra={1} intensity={60} color="#ffffff" />

      <Rig mobile={mobile} rtl={rtl} />

      <mesh rotation-x={-Math.PI / 2} position={[0, -1.65, 0]}>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial
          blur={[420, 120]}
          resolution={mobile ? 512 : 1024}
          mixBlur={1}
          mixStrength={26}
          roughness={1}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#040507"
          metalness={0}
          envMap={blackEnv}
          envMapIntensity={0}
          mirror={0}
        />
      </mesh>

      <EffectComposer multisampling={mobile ? 0 : 4}>
        <Bloom intensity={0.85} luminanceThreshold={0.9} luminanceSmoothing={0.2} mipmapBlur />
        <Vignette eskil={false} offset={0.2} darkness={0.7} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </Canvas>
  );
}
