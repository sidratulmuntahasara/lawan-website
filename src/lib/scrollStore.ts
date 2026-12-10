/** Shared mutable scroll state: written by GSAP ScrollTrigger, read every frame by the 3D scene and overlays. */
export const stageStore = {
  target: 0, // raw progress 0..1 of the 3D stage
  p: 0, // damped progress
  velocity: 0, // scroll speed (damped), drives sparks
  ready: false, // intro finished
};

/** Screen-space anchors for the exploded-view labels (written by the 3D scene, read by the DOM overlay). */
export const labelStore = Array.from({ length: 5 }, () => ({ x: 0, y: 0, o: 0 }));
