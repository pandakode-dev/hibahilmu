"use client";

import React, { useState } from "react";
import { MapPin, Maximize2, Navigation, X } from "lucide-react";

export const BlynkLiveGpsMapWidget: React.FC<{
  judul: string;
  virtualPin: string;
  latitude: number;
  longitude: number;
}> = ({ judul, virtualPin, latitude, longitude }) => {
  const [bukaPopupPeta, setBukaPopupPeta] = useState<boolean>(false);

  const lat = Number.isFinite(latitude) ? latitude : 1.6667;
  const lng = Number.isFinite(longitude) ? longitude : 101.45;

  // Bounding box OpenStreetMap di sekitar koordinat (lat, lng)
  const delta = 0.015;
  const bbox = `${(lng - delta).toFixed(5)}%2C${(lat - delta).toFixed(5)}%2C${(
    lng + delta
  ).toFixed(5)}%2C${(lat + delta).toFixed(5)}`;
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(
    5
  )}%2C${lng.toFixed(5)}`;

  return (
    <div className="w-full h-full flex flex-col gap-1.5">
      {/* Baris Koordinat Live + Tombol Perbesar Peta */}
      <div className="flex items-center justify-between gap-1 text-[10px]">
        <span className="font-mono font-bold text-emerald-300 flex items-center gap-1 truncate">
          <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setBukaPopupPeta(true);
          }}
          title="Perbesar Peta GPS"
          className="p-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shrink-0"
        >
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>

      {/* Preview Peta Interaktif di Dalam Kartu Widget */}
      <div className="flex-1 min-h-[88px] rounded-xl overflow-hidden border border-slate-700 bg-slate-950 relative">
        <iframe
          title={`Peta GPS ${virtualPin}`}
          src={osmUrl}
          className="w-full h-full border-0"
          loading="lazy"
        />
        <div className="absolute bottom-1 left-1 bg-slate-950/85 border border-emerald-500/40 px-1.5 py-0.5 rounded text-[9px] font-mono text-amber-300 pointer-events-none">
          GPS FIX • {lat.toFixed(4)}, {lng.toFixed(4)}
        </div>
      </div>

      {/* Popup Modal Peta Besar */}
      {bukaPopupPeta && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setBukaPopupPeta(false);
          }}
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-950 border-2 border-emerald-500/60 rounded-3xl max-w-4xl w-full p-5 space-y-3.5 shadow-2xl text-white"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500 text-slate-950 font-mono font-black text-xs">
                    {virtualPin}
                  </span>
                  <h3 className="font-black text-base text-white flex items-center gap-1.5">
                    <Navigation className="w-4 h-4 text-emerald-400" /> {judul}
                  </h3>
                </div>
                <p className="text-xs font-mono text-amber-300 mt-1">
                  Latitude: {lat.toFixed(5)} | Longitude: {lng.toFixed(5)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBukaPopupPeta(false)}
                className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full h-[420px] rounded-2xl overflow-hidden border border-slate-800">
              <iframe
                title={`Peta GPS Besar ${virtualPin}`}
                src={osmUrl}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};