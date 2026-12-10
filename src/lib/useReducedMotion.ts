export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isCoarse = () => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
export function webglSupported() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && c.getContext("webgl2")) || !!(window.WebGLRenderingContext && c.getContext("webgl"));
  } catch { return false; }
}
