import { describe, expect, it } from "vitest";
import { BUILTIN_PANELS } from "@/lib/led/catalog";
import { newProject } from "@/lib/led/model";
import { scene3d } from "@/lib/led/scene3d";

for (const size of ["500×500", "500×1000"]) describe(`esquina ${size}`, () => {
  for (const angle of [90, 45]) it(`${angle}° keeps the fold edge continuous`, () => {
    const panel = BUILTIN_PANELS.find((p) => p.widthMm === 500 && p.heightMm === (size === "500×500" ? 500 : 1000))!;
    const p = newProject(panel); const s = p.screens[0]!;
    s.geometry = { ...s.geometry, type: "esquina", mode: "facetada", angleDeg: angle, foldAfterColumn: 4 };
    const cabs = scene3d(p, (id) => BUILTIN_PANELS.find((x) => x.id === id));
    const row = cabs.filter((c) => Math.abs(c.y - cabs[0]!.y) < 1e-6).sort((a, b) => a.x - b.x);
    const a = row[3]!, b = row[4]!;
    const edgeA = [a.x + Math.cos(a.rotY) * a.w / 2, a.z - Math.sin(a.rotY) * a.w / 2];
    const edgeB = [b.x - Math.cos(b.rotY) * b.w / 2, b.z + Math.sin(b.rotY) * b.w / 2];
    expect(Math.hypot(edgeA[0]! - edgeB[0]!, edgeA[1]! - edgeB[1]!)).toBeLessThan(1e-6);
    expect(Math.abs(a.rotY - b.rotY) * 180 / Math.PI).toBeCloseTo(angle, 6);
  });
});
