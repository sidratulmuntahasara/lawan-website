import * as THREE from "three";

/** Total length of the part (scene units) and the raw bar radius. */
export const L = 6.4;
export const STOCK_R = 1.0;

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const tri = (p: number) => 4 * Math.abs(p - Math.floor(p) - 0.5) - 1; // -1..1 triangle wave

export type SegId = "tail" | "seat" | "flange" | "shoulder" | "thread";
export interface SegDef {
  id: SegId;
  u0: number;
  u1: number;
  density: number; // rings per unit length
  radial: number; // radial segments (desktop)
  fn: (u: number, th: number) => number; // finished radius
}

const chamfer = (u: number, u0: number, u1: number, c0: number, c1: number) =>
  Math.max(0, c0 - (u - u0)) + Math.max(0, c1 - (u1 - u));

export const SEGMENTS: SegDef[] = [
  {
    id: "tail", u0: 0, u1: 1.5, density: 90, radial: 96,
    fn: (u) => {
      const groove = 0.13 * sstep(1.27, 1.31, u) * (1 - sstep(1.4, 1.44, u));
      return 0.56 - groove - chamfer(u, 0, 1.5, 0.1, 0.04);
    },
  },
  { id: "seat", u0: 1.5, u1: 2.7, density: 70, radial: 96, fn: (u) => 0.74 - chamfer(u, 1.5, 2.7, 0.05, 0.05) },
  { id: "flange", u0: 2.7, u1: 3.3, density: 90, radial: 112, fn: (u) => 1.0 - chamfer(u, 2.7, 3.3, 0.07, 0.07) },
  { id: "shoulder", u0: 3.3, u1: 4.5, density: 70, radial: 96, fn: (u) => 0.8 - chamfer(u, 3.3, 4.5, 0.05, 0.05) },
  {
    id: "thread", u0: 4.5, u1: 6.4, density: 130, radial: 120,
    fn: (u, th) => {
      const pitch = 0.17;
      const env = sstep(4.5, 4.72, u) * (1 - sstep(6.2, 6.36, u));
      const t = 0.045 * tri(u / pitch + th / (2 * Math.PI)) * (0.35 + 0.65 * env);
      return 0.56 + t - chamfer(u, 4.5, 6.4, 0.03, 0.1);
    },
  },
];

export const segCenter = (s: SegDef) => (s.u0 + s.u1) / 2;

const RAW = new THREE.Color("#7b8089");
const FIN = new THREE.Color("#e4e8ee");
const tmp = new THREE.Color();

export class SegmentGeometry {
  geometry = new THREE.BufferGeometry();
  private R: number;
  private C: number;
  private us: Float32Array;
  private pos: Float32Array;
  private col: Float32Array;
  private idxCapL: number;
  private idxCapR: number;
  private state = "";
  constructor(private def: SegDef, private M: number) {
    const len = def.u1 - def.u0;
    this.R = Math.max(2, Math.round(len * def.density) + 1);
    this.C = M + 1;
    this.us = new Float32Array(this.R);
    for (let i = 0; i < this.R; i++) this.us[i] = def.u0 + (len * i) / (this.R - 1);

    const ringVerts = this.R * this.C;
    this.idxCapL = ringVerts;
    this.idxCapR = ringVerts + 1 + this.C;
    const total = ringVerts + 2 * (1 + this.C);
    this.pos = new Float32Array(total * 3);
    this.col = new Float32Array(total * 3);
    const uv = new Float32Array(total * 2);
    for (let i = 0; i < this.R; i++)
      for (let c = 0; c < this.C; c++) {
        const k = i * this.C + c;
        uv[k * 2] = this.us[i] / L;
        uv[k * 2 + 1] = c / M;
      }
    // cap uvs: planar-ish
    for (let k = ringVerts; k < total; k++) { uv[k * 2] = 0.5; uv[k * 2 + 1] = 0.5; }

    const idx: number[] = [];
    for (let i = 0; i < this.R - 1; i++)
      for (let c = 0; c < M; c++) {
        const a = i * this.C + c, b = a + 1, c2 = a + this.C, d = c2 + 1;
        idx.push(a, b, c2, b, d, c2);
      }
    for (let c = 0; c < M; c++) {
      idx.push(this.idxCapL, this.idxCapL + 1 + c + 1, this.idxCapL + 1 + c); // -x
      idx.push(this.idxCapR, this.idxCapR + 1 + c, this.idxCapR + 1 + c + 1); // +x
    }
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.geometry.setAttribute("color", new THREE.BufferAttribute(this.col, 3));
    this.geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    this.geometry.setIndex(idx);
    this.update(L + 1, true);
    this.geometry.computeBoundingSphere();
    this.geometry.boundingSphere!.radius = 3.5;
  }

  /** uTool: axial position of the cutting tool in part-local coordinates (finished where u > uTool). */
  update(uTool: number, force = false) {
    const { def, M, C, R } = this;
    const state = uTool + 0.12 < def.u0 ? "done" : uTool - 0.12 > def.u1 ? "raw" : "cut";
    if (!force && state !== "cut" && state === this.state) return;
    this.state = state;
    const p = this.pos, col = this.col;
    const rimR = (u: number, th: number) => {
      const fin = state === "done" ? 1 : state === "raw" ? 0 : sstep(uTool - 0.07, uTool + 0.07, u);
      return { r: STOCK_R + (def.fn(u, th) - STOCK_R) * fin, fin };
    };
    for (let i = 0; i < R; i++) {
      const u = this.us[i];
      const x = u - L / 2;
      for (let c = 0; c < C; c++) {
        const th = (c / M) * Math.PI * 2;
        const { r, fin } = rimR(u, th);
        const k = (i * C + c) * 3;
        p[k] = x; p[k + 1] = r * Math.cos(th); p[k + 2] = r * Math.sin(th);
        tmp.copy(RAW).lerp(FIN, fin);
        col[k] = tmp.r; col[k + 1] = tmp.g; col[k + 2] = tmp.b;
      }
    }
    const cap = (base: number, u: number) => {
      const x = u - L / 2;
      const cc = base * 3;
      p[cc] = x; p[cc + 1] = 0; p[cc + 2] = 0;
      const k0 = this.R; void k0;
      tmp.copy(RAW).lerp(FIN, 0.55);
      col[cc] = tmp.r; col[cc + 1] = tmp.g; col[cc + 2] = tmp.b;
      for (let c = 0; c < C; c++) {
        const th = (c / M) * Math.PI * 2;
        const { r, fin } = rimR(u, th);
        const k = (base + 1 + c) * 3;
        p[k] = x; p[k + 1] = r * Math.cos(th); p[k + 2] = r * Math.sin(th);
        tmp.copy(RAW).lerp(FIN, fin * 0.7);
        col[k] = tmp.r; col[k + 1] = tmp.g; col[k + 2] = tmp.b;
      }
    };
    cap(this.idxCapL, def.u0);
    cap(this.idxCapR, def.u1);
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.computeVertexNormals();
    // average the seam normals (first and last column) so there is no visible line
    const n = this.geometry.attributes.normal.array as Float32Array;
    for (let i = 0; i < R; i++) {
      const a = i * C * 3, b = (i * C + M) * 3;
      for (let k = 0; k < 3; k++) { const v = (n[a + k] + n[b + k]) / 2; n[a + k] = v; n[b + k] = v; }
    }
    this.geometry.attributes.normal.needsUpdate = true;
  }

  /** Finished radius at u (angle-independent, for placing the tool). */
  finishedRadius(u: number) { return this.def.fn(u, 0); }
  dispose() { this.geometry.dispose(); }
}

export function finishedRadiusAt(u: number): number {
  const s = SEGMENTS.find((s) => u >= s.u0 && u <= s.u1) ?? SEGMENTS[SEGMENTS.length - 1];
  return s.id === "thread" ? 0.56 : s.fn(Math.min(Math.max(u, s.u0), s.u1), 0);
}
export function rawOrFinishedRadius(u: number, uTool: number): number {
  const f = sstep(uTool - 0.07, uTool + 0.07, u);
  return STOCK_R + (finishedRadiusAt(u) - STOCK_R) * f;
}
