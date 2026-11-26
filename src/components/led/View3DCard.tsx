import { t, translateValue, useLocale } from "@/lib/i18n/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ImageDown } from "lucide-react";
import { Btn, Card } from "./ui";

const Scene3D = lazy(() => import("./Scene3D"));

export function View3DCard({ selected, dark }: { selected?: string; dark: boolean }) {
  useLocale();
  const [ready, setReady] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const savePng = () => {
    const canvas = box.current?.querySelector("canvas");
    if (!canvas) return;
    canvas.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "vista-3d.png";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    }, "image/png");
  };
  useEffect(() => setReady(true), []);
  return (
    <Card title={t("Vista 3D")}>
      <div className="mb-2 flex justify-end"><Btn variant="outline" className="h-8 text-xs" onClick={savePng}><ImageDown size={14} />{t("Descargar PNG 3D")}</Btn></div>
      <div ref={box} className="aspect-[16/9] w-full touch-none overscroll-contain overflow-hidden rounded-md border border-border bg-muted">
        {ready && <Suspense fallback={<div className="grid h-full place-items-center text-xs text-muted-foreground">{t("Cargando vista 3D…")}</div>}><Scene3D selected={selected} dark={dark} /></Suspense>}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{t("Arrastrá para girar, rueda para acercar, clic derecho para desplazar. Esquema sin escala estructural: curvas y cilindros se dibujan con el radio calculado; compatibilidad mecánica pendiente de confirmar.")}</p>
    </Card>
  );
}
