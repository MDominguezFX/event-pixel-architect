// Captura de la vista 3D tal como la ve el usuario (mismo ángulo y zoom). Solo navegador.
let current: HTMLCanvasElement | null = null;
export const registerView3d = (c: HTMLCanvasElement | null) => { current = c; };
export const view3dCanvas = (): HTMLCanvasElement | null => (current && current.isConnected ? current : (typeof document !== "undefined" ? document.querySelector<HTMLCanvasElement>("[data-view3d] canvas") : null));
export function view3dDataUrl(): string | null {
  const c = view3dCanvas();
  try { return c ? c.toDataURL("image/png") : null; } catch { return null; }
}
export function downloadView3d(name = "vista-3d.png"): boolean {
  const c = view3dCanvas();
  if (!c) return false;
  c.toBlob((b) => {
    if (!b) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }, "image/png");
  return true;
}
