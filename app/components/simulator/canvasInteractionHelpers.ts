// app/components/simulator/canvasInteractionHelpers.ts
import type { NodeKomponenKanvas } from "./ElectronicAndIotCanvas";
import { ambilLayoutFisikKomponen, TitikPinFisik } from "./pinoutDefinitions";

export interface TargetSnapPin {
  nodeId: string;
  nodeLabel: string;
  pin: TitikPinFisik;
  absX: number;
  absY: number;
  jarak: number;
}

/**
 * Menghitung koordinat (x, y) tepat pada ruang koordinat kanvas dalam.
 * Menggunakan getBoundingClientRect() dari elemen kanvas dalam yang sudah
 * terkena scroll & transform scale, sehingga selalu presisi 1:1 dengan posisi mouse.
 */
export function hitungKoordinatKanvasPresisi(
  clientX: number,
  clientY: number,
  targetEl: HTMLElement | null,
  skalaZoom: number
): { x: number; y: number } | null {
  if (!targetEl) return null;
  const rect = targetEl.getBoundingClientRect();
  const zoomAman = skalaZoom > 0 ? skalaZoom : 1;
  return {
    x: Math.round((clientX - rect.left) / zoomAman),
    y: Math.round((clientY - rect.top) / zoomAman),
  };
}

/**
 * Mencari pin terdekat dalam radius tertentu (default 22px) untuk efek
 * Magnetic Auto-Snap saat pengguna sedang menarik kabel.
 */
export function cariPinTerdekatUntukSnap(
  cursorX: number,
  cursorY: number,
  nodes: NodeKomponenKanvas[],
  asalNodeId: string,
  asalPinId: string,
  radiusSnap = 22
): TargetSnapPin | null {
  let terbaik: TargetSnapPin | null = null;

  for (const node of nodes) {
    const layout = ambilLayoutFisikKomponen(node.tipe);
    for (const pin of layout.pins) {
      if (node.id === asalNodeId && pin.idPin === asalPinId) continue;
      const absX = node.x + pin.x;
      const absY = node.y + pin.y + 18; // +18px tinggi header label komponen
      const jarak = Math.hypot(cursorX - absX, cursorY - absY);

      if (jarak <= radiusSnap && (!terbaik || jarak < terbaik.jarak)) {
        terbaik = {
          nodeId: node.id,
          nodeLabel: node.label,
          pin,
          absX,
          absY,
          jarak,
        };
      }
    }
  }

  return terbaik;
}

/**
 * Snap halus ke kelipatan grid (default 5px) agar posisi komponen rapi tanpa terasa kaku.
 */
export function snapHalusKeGrid(nilai: number, grid = 5): number {
  return Math.round(nilai / grid) * grid;
}