import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { buildScene } from "@/components/fx/scenes";

// The 3D stage frames every object by Built.radius, so nothing may ever reach past it.
function farthest(root: THREE.Object3D) {
  root.updateWorldMatrix(true, true);
  let max = 0;
  const v = new THREE.Vector3();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    const pos = mesh.geometry?.getAttribute?.("position");
    if (!pos || !(o as THREE.Mesh).isMesh && !(o as THREE.LineSegments).isLineSegments) return;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
      max = Math.max(max, v.length());
    }
  });
  return max;
}

describe.each(["browser", "rack"] as const)("%s scene", (kind) => {
  const ctx = { glow: new THREE.Texture() };

  it("builds and keeps every part inside its radius while it animates", () => {
    const built = buildScene(kind, ctx);
    expect(built.radius).toBeGreaterThan(1);
    let worst = 0;
    for (let t = 0; t < 40; t += 0.37) {
      built.update?.(0.016, t);
      worst = Math.max(worst, farthest(built.root));
    }
    expect(worst).toBeLessThanOrEqual(built.radius);
    expect(Number.isFinite(worst)).toBe(true);
  });

  it("has a lot of parts but no empty or broken geometry", () => {
    const built = buildScene(kind, ctx);
    let meshes = 0;
    built.root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        meshes++;
        const pos = m.geometry.getAttribute("position");
        expect(pos.count).toBeGreaterThan(0);
        for (let i = 0; i < pos.count * 3; i++) expect(Number.isNaN((pos.array as Float32Array)[i])).toBe(false);
      }
    });
    expect(meshes).toBeGreaterThan(20);
  });
});
