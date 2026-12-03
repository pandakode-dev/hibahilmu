"use client";

import React from "react";
import { MapPin, Navigation } from "lucide-react";
import { NodeKomponenKanvas } from "./ElectronicAndIotCanvas";

const PRESET_LOKASI_GPS = [
  { nama: "Dumai, Riau", lat: 1.6667, lng: 101.4500 },
  { nama: "Pekanbaru (PCR)", lat: 0.5707, lng: 101.4255 },
  { nama: "Jakarta", lat: -6.2088, lng: 106.8456 },
];

export const GpsCoordinateInspectorBox: React.FC<{
  node: NodeKomponenKanvas;
  onUpdate: (perubahan: Partial<NodeKomponenKanvas>) => void;
}> = ({ node, onUpdate }) => {
  const lat = node.latitude ?? 1.6667;
  const lng = node.longitude ?? 101.4500;

  const handleUbahLat = (val: string) => {
    const num = parseFloat(val);
    if (!Number.isNaN(num)) {
      onUpdate({ latitude: Math.max(-90, Math.min(90, num)) });
    }
  };

  const handleUbahLng = (val: string) => {
    const num = parseFloat(val);
    if (!Number.isNaN(num)) {
      onUpdate({ longitude: Math.max(-180, Math.min(180, num)) });
    }
  };

  return (
    <div className="bg-slate-950/90 border border-emerald-500/40 rounded-2xl p-3.5 space-y-3 text-xs">
      <div className="flex items-center gap-1.5 font-black text-emerald-400 uppercase tracking-wide">
        <Navigation className="w-3.5 h-3.5" />
        KOORDINAT GPS NEO-6M (LATITUDE &amp; LONGITUDE)
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase">
            Latitude (-90 s/d 90)
          </label>
          <input
            type="number"
            step="0.0001"
            min={-90}
            max={90}
            value={lat}
            onChange={(e) => handleUbahLat(e.target.value)}
            className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-amber-300 font-mono font-bold text-xs focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-400 uppercase">
            Longitude (-180 s/d 180)
          </label>
          <input
            type="number"
            step="0.0001"
            min={-180}
            max={180}
            value={lng}
            onChange={(e) => handleUbahLng(e.target.value)}
            className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sky-300 font-mono font-bold text-xs focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {/* Tombol Preset Lokasi Cepat */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
          <MapPin className="w-3 h-3 text-rose-400" /> Preset:
        </span>
        {PRESET_LOKASI_GPS.map((loc) => (
          <button
            key={loc.nama}
            type="button"
            onClick={() => onUpdate({ latitude: loc.lat, longitude: loc.lng })}
            className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-indigo-600 text-slate-200 hover:text-white border border-slate-700 text-[10px] font-bold cursor-pointer transition"
          >
            {loc.nama}
          </button>
        ))}
      </div>

      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-2 font-mono text-[10px] text-slate-300">
        Output TXD (9600 bps):{" "}
        <span className="text-emerald-300 font-bold">
          Lat: {lat.toFixed(4)}, Lon: {lng.toFixed(4)}
        </span>
      </div>
    </div>
  );
};