"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { toPng } from "html-to-image";
import {
  Activity,
  BarChart3,
  Camera,
  Check,
  Loader2,
  Maximize2,
  PieChart,
  RotateCcw,
  ScatterChart,
  TrendingUp,
  X,
} from "lucide-react";

export type TipeGrafikBlynk = "line" | "area" | "bar" | "pie" | "scatter";

interface TitikDataGrafik {
  waktu: string;
  nilai: number;
}

const WARNA_HEX_MAP: Record<string, { utama: string; muda: string }> = {
  emerald: { utama: "#10b981", muda: "#34d399" },
  sky: { utama: "#0ea5e9", muda: "#38bdf8" },
  amber: { utama: "#f59e0b", muda: "#fbbf24" },
  rose: { utama: "#f43f5e", muda: "#fb7185" },
  indigo: { utama: "#6366f1", muda: "#818cf8" },
};

const PILIHAN_TIPE_GRAFIK: {
  id: TipeGrafikBlynk;
  label: string;
  ikon: React.ReactNode;
}[] = [
  { id: "line", label: "Line", ikon: <TrendingUp className="w-3.5 h-3.5" /> },
  { id: "area", label: "Area", ikon: <Activity className="w-3.5 h-3.5" /> },
  { id: "bar", label: "Bar", ikon: <BarChart3 className="w-3.5 h-3.5" /> },
  { id: "pie", label: "Pie", ikon: <PieChart className="w-3.5 h-3.5" /> },
  { id: "scatter", label: "Scatter", ikon: <ScatterChart className="w-3.5 h-3.5" /> },
];

export const BlynkLiveSuperChartWidget: React.FC<{
  judul: string;
  virtualPin: string;
  satuan?: string;
  nilaiSekarang: number;
  warna?: string;
}> = ({ judul, virtualPin, satuan = "", nilaiSekarang, warna = "emerald" }) => {
  const palet = WARNA_HEX_MAP[warna] || WARNA_HEX_MAP.emerald;
  const nilaiAman = Number.isFinite(nilaiSekarang) ? nilaiSekarang : 0;

  const popupCardRef = useRef<HTMLDivElement | null>(null);
  const [tipeGrafik, setTipeGrafik] = useState<TipeGrafikBlynk>("line");
  const [bukaPopup, setBukaPopup] = useState<boolean>(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [sedangSsPopup, setSedangSsPopup] = useState<boolean>(false);
  const [suksesSsPopup, setSuksesSsPopup] = useState<boolean>(false);

  const [riwayat, setRiwayat] = useState<TitikDataGrafik[]>(() => {
    const sekarang = new Date();
    return Array.from({ length: 8 }).map((_, idx) => {
      const t = new Date(sekarang.getTime() - (7 - idx) * 2000);
      const jam = t.toLocaleTimeString("id-ID", { hour12: false });
      return { waktu: jam, nilai: nilaiAman };
    });
  });

  useEffect(() => {
    const jam = new Date().toLocaleTimeString("id-ID", { hour12: false });
    setRiwayat((prev) => {
      const terakhir = prev[prev.length - 1];
      if (terakhir && terakhir.nilai === nilaiAman && prev.length >= 8) {
        return prev;
      }
      return [...prev.slice(-19), { waktu: jam, nilai: nilaiAman }];
    });
  }, [nilaiAman]);

  const handleScreenshotPopup = async () => {
    if (!popupCardRef.current || sedangSsPopup) return;
    setSedangSsPopup(true);
    setSuksesSsPopup(false);
    try {
      const dataUrl = await toPng(popupCardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#020617",
      });
      const stempel = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
      const link = document.createElement("a");
      link.download = `grafik_${virtualPin}_${tipeGrafik}_${stempel}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setSuksesSsPopup(true);
      setTimeout(() => setSuksesSsPopup(false), 2500);
    } catch (err) {
      console.error("Gagal screenshot grafik popup:", err);
      alert("Gagal mengambil screenshot grafik.");
    } finally {
      setSedangSsPopup(false);
    }
  };

  const stats = useMemo(() => {
    const vals = riwayat.map((r) => r.nilai);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const avg = vals.reduce((a, b) => a + b, 0) / Math.max(1, vals.length);
    const yMin = min === max ? Math.max(0, min - 10) : Math.floor(min - (max - min) * 0.15);
    const yMax = min === max ? max + 10 : Math.ceil(max + (max - min) * 0.15);
    return { min, max, avg, yMin, yMax };
  }, [riwayat]);

  const dataPie = useMemo(() => {
    const rentang = Math.max(1, stats.max - stats.min);
    const batas1 = stats.min + rentang / 3;
    const batas2 = stats.min + (2 * rentang) / 3;
    let rendah = 0;
    let sedang = 0;
    let tinggi = 0;
    riwayat.forEach((r) => {
      if (r.nilai <= batas1) rendah++;
      else if (r.nilai <= batas2) sedang++;
      else tinggi++;
    });
    const total = Math.max(1, riwayat.length);
    return [
      { label: `Rendah (≤ ${batas1.toFixed(1)}${satuan})`, count: rendah, pct: Math.round((rendah / total) * 100), color: "#38bdf8" },
      { label: `Sedang (${batas1.toFixed(1)}–${batas2.toFixed(1)}${satuan})`, count: sedang, pct: Math.round((sedang / total) * 100), color: "#f59e0b" },
      { label: `Tinggi (> ${batas2.toFixed(1)}${satuan})`, count: tinggi, pct: Math.round((tinggi / total) * 100), color: "#f43f5e" },
    ];
  }, [riwayat, stats, satuan]);

  const renderPieSvg = (ukuranPx: number) => {
    const cx = ukuranPx / 2;
    const cy = ukuranPx / 2;
    const r = ukuranPx * 0.38;
    const total = Math.max(1, riwayat.length);
    let sudutMulai = -Math.PI / 2;

    return (
      <svg viewBox={`0 0 ${ukuranPx} ${ukuranPx}`} className="w-full h-full">
        {dataPie.map((seg, idx) => {
          if (seg.count === 0) return null;
          const sudut = (seg.count / total) * Math.PI * 2;
          if (seg.count === total) {
            return <circle key={idx} cx={cx} cy={cy} r={r} fill={seg.color} />;
          }
          const x1 = cx + r * Math.cos(sudutMulai);
          const y1 = cy + r * Math.sin(sudutMulai);
          const x2 = cx + r * Math.cos(sudutMulai + sudut);
          const y2 = cy + r * Math.sin(sudutMulai + sudut);
          const largeArc = sudut > Math.PI ? 1 : 0;
          const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
          sudutMulai += sudut;
          return (
            <path key={idx} d={d} fill={seg.color} stroke="#0f172a" strokeWidth="2" />
          );
        })}
        <circle cx={cx} cy={cy} r={r * 0.52} fill="#090f1d" />
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fontSize={ukuranPx * 0.11}
          fill="#f8fafc"
          fontFamily="monospace"
          fontWeight="bold"
        >
          {nilaiAman}
          {satuan}
        </text>
      </svg>
    );
  };

  const renderCartesianSvg = (w: number, h: number, tampilkanSumbu: boolean) => {
    const padL = tampilkanSumbu ? 56 : 8;
    const padR = tampilkanSumbu ? 20 : 8;
    const padT = tampilkanSumbu ? 20 : 8;
    const padB = tampilkanSumbu ? 38 : 8;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const rangeY = Math.max(1, stats.yMax - stats.yMin);

    const coords = riwayat.map((pt, idx) => {
      const x =
        riwayat.length <= 1
          ? padL + plotW / 2
          : padL + (idx / (riwayat.length - 1)) * plotW;
      const y = padT + plotH - ((pt.nilai - stats.yMin) / rangeY) * plotH;
      return { ...pt, x, y, idx };
    });

    const linePath = coords
      .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${coords[coords.length - 1]?.x.toFixed(1) || padL} ${(padT + plotH).toFixed(1)} L ${coords[0]?.x.toFixed(1) || padL} ${(padT + plotH).toFixed(1)} Z`;
    const barW = Math.max(6, Math.min(28, plotW / Math.max(1, coords.length) - 4));

    return (
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full select-none">
        <defs>
          <linearGradient id={`grad-${virtualPin}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palet.utama} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palet.utama} stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {tampilkanSumbu &&
          [0, 0.25, 0.5, 0.75, 1].map((f, i) => {
            const yPos = padT + plotH - f * plotH;
            const yVal = stats.yMin + f * rangeY;
            return (
              <g key={i}>
                <line x1={padL} y1={yPos} x2={w - padR} y2={yPos} stroke="#1e293b" strokeDasharray="4 4" />
                <text x={padL - 8} y={yPos + 4} textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="monospace">
                  {yVal.toFixed(0)}
                  {satuan}
                </text>
              </g>
            );
          })}

        {tampilkanSumbu && (
          <>
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#475569" strokeWidth="1.5" />
            <line x1={padL} y1={padT + plotH} x2={w - padR} y2={padT + plotH} stroke="#475569" strokeWidth="1.5" />
          </>
        )}

        {tipeGrafik === "area" && <path d={areaPath} fill={`url(#grad-${virtualPin})`} />}
        {(tipeGrafik === "line" || tipeGrafik === "area") && (
          <path d={linePath} fill="none" stroke={palet.muda} strokeWidth={tampilkanSumbu ? 3 : 2.2} strokeLinejoin="round" />
        )}

        {tipeGrafik === "bar" &&
          coords.map((c) => (
            <rect
              key={c.idx}
              x={c.x - barW / 2}
              y={c.y}
              width={barW}
              height={Math.max(2, padT + plotH - c.y)}
              rx="3"
              fill={hoverIdx === c.idx ? "#facc15" : palet.utama}
              opacity="0.9"
              onMouseEnter={() => tampilkanSumbu && setHoverIdx(c.idx)}
              onMouseLeave={() => tampilkanSumbu && setHoverIdx(null)}
              className={tampilkanSumbu ? "cursor-pointer transition-all" : ""}
            />
          ))}

        {tipeGrafik !== "bar" &&
          coords.map((c) => (
            <g key={c.idx}>
              <circle
                cx={c.x}
                cy={c.y}
                r={hoverIdx === c.idx ? 7 : tampilkanSumbu ? 4.5 : 2.5}
                fill={hoverIdx === c.idx ? "#facc15" : palet.muda}
                stroke="#0f172a"
                strokeWidth="1.5"
                onMouseEnter={() => tampilkanSumbu && setHoverIdx(c.idx)}
                onMouseLeave={() => tampilkanSumbu && setHoverIdx(null)}
                className={tampilkanSumbu ? "cursor-pointer" : ""}
              />
            </g>
          ))}

        {tampilkanSumbu &&
          coords
            .filter((_, i) => i === 0 || i === coords.length - 1 || i % Math.max(1, Math.floor(coords.length / 5)) === 0)
            .map((c) => (
              <text key={c.idx} x={c.x} y={padT + plotH + 20} textAnchor="middle" fontSize="10" fill="#94a3b8" fontFamily="monospace">
                {c.waktu}
              </text>
            ))}

        {tampilkanSumbu && hoverIdx !== null && coords[hoverIdx] && (
          <g pointerEvents="none">
            <line
              x1={coords[hoverIdx].x}
              y1={padT}
              x2={coords[hoverIdx].x}
              y2={padT + plotH}
              stroke="#facc15"
              strokeDasharray="3 3"
              opacity="0.6"
            />
            <rect
              x={Math.min(w - 175, Math.max(padL + 4, coords[hoverIdx].x - 75))}
              y={Math.max(padT, coords[hoverIdx].y - 44)}
              width="160"
              height="34"
              rx="6"
              fill="#020617"
              stroke="#facc15"
              strokeWidth="1.2"
            />
            <text
              x={Math.min(w - 95, Math.max(padL + 84, coords[hoverIdx].x + 5))}
              y={Math.max(padT + 14, coords[hoverIdx].y - 30)}
              textAnchor="middle"
              fontSize="10.5"
              fill="#fde047"
              fontFamily="monospace"
              fontWeight="bold"
            >
              Y: {coords[hoverIdx].nilai} {satuan}
            </text>
            <text
              x={Math.min(w - 95, Math.max(padL + 84, coords[hoverIdx].x + 5))}
              y={Math.max(padT + 27, coords[hoverIdx].y - 17)}
              textAnchor="middle"
              fontSize="9.5"
              fill="#cbd5e1"
              fontFamily="monospace"
            >
              X: {coords[hoverIdx].waktu}
            </text>
          </g>
        )}
      </svg>
    );
  };

  return (
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-1 text-[10px]">
        <div className="flex items-center gap-1">
          {(["line", "bar", "pie"] as TipeGrafikBlynk[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setTipeGrafik(t);
              }}
              className={`px-1.5 py-0.5 rounded font-bold uppercase cursor-pointer ${
                tipeGrafik === t
                  ? "bg-emerald-500 text-slate-950"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-mono font-black text-amber-300">
            {nilaiAman}
            {satuan}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setBukaPopup(true);
            }}
            title="Perbesar Grafik & Lihat Sumbu X, Y"
            className="p-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div
        onClick={(e) => {
          e.stopPropagation();
          setBukaPopup(true);
        }}
        className="flex-1 min-h-[75px] bg-slate-950/90 border border-slate-800 hover:border-emerald-400 rounded-xl p-1.5 cursor-pointer transition relative group"
      >
        {tipeGrafik === "pie" ? renderPieSvg(110) : renderCartesianSvg(240, 88, false)}
        <span className="opacity-0 group-hover:opacity-100 transition absolute bottom-1 right-1.5 text-[9px] font-bold bg-slate-900/90 text-emerald-300 px-1.5 py-0.5 rounded">
          Klik untuk Perbesar ↗
        </span>
      </div>

      {/* ================= POPUP MODAL DI-PORTAL KE BODY (BEBAS TERTIMPA) ================= */}
      {bukaPopup &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={(e) => {
              e.stopPropagation();
              setBukaPopup(false);
            }}
            className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              ref={popupCardRef}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-950 border-2 border-emerald-500/60 rounded-3xl max-w-4xl w-full p-5 sm:p-6 space-y-4 shadow-2xl text-white"
            >
              <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500 text-slate-950 font-mono font-black text-xs">
                      {virtualPin}
                    </span>
                    <h3 className="font-black text-base sm:text-lg text-white">
                      {judul}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Arahkan kursor pada titik/batang grafik untuk melihat nilai koordinat (X: Waktu, Y: {satuan || "Nilai"}) secara presisi.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleScreenshotPopup}
                    disabled={sedangSsPopup}
                    className={`px-3 py-2 rounded-xl font-black text-xs flex items-center gap-1.5 cursor-pointer border transition ${
                      suksesSsPopup
                        ? "bg-emerald-500 text-slate-950 border-emerald-300"
                        : "bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400/60"
                    }`}
                  >
                    {sedangSsPopup ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Memproses...
                      </>
                    ) : suksesSsPopup ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Tersimpan (.PNG)
                      </>
                    ) : (
                      <>
                        <Camera className="w-3.5 h-3.5" /> Screenshot Grafik
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setBukaPopup(false)}
                    className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {PILIHAN_TIPE_GRAFIK.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTipeGrafik(item.id)}
                      className={`px-3 py-1.5 rounded-xl font-black text-xs flex items-center gap-1.5 cursor-pointer border transition ${
                        tipeGrafik === item.id
                          ? "bg-emerald-500 text-slate-950 border-white"
                          : "bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-400"
                      }`}
                    >
                      {item.ikon} {item.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setRiwayat([
                      {
                        waktu: new Date().toLocaleTimeString("id-ID", { hour12: false }),
                        nilai: nilaiAman,
                      },
                    ])
                  }
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Riwayat
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Nilai Terkini (Y)</div>
                  <div className="text-lg font-mono font-black text-emerald-400">
                    {nilaiAman} {satuan}
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Minimum (Y)</div>
                  <div className="text-lg font-mono font-black text-sky-400">
                    {stats.min} {satuan}
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Maksimum (Y)</div>
                  <div className="text-lg font-mono font-black text-rose-400">
                    {stats.max} {satuan}
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Rata-rata ({riwayat.length} Sampel X)</div>
                  <div className="text-lg font-mono font-black text-amber-300">
                    {stats.avg.toFixed(1)} {satuan}
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 h-[340px] flex items-center justify-center">
                {tipeGrafik === "pie" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center w-full max-w-2xl">
                    <div className="h-[250px]">{renderPieSvg(240)}</div>
                    <div className="space-y-3 text-xs">
                      <div className="font-black text-amber-300 uppercase">
                        Distribusi Zona Data ({riwayat.length} Sampel)
                      </div>
                      {dataPie.map((seg, i) => (
                        <div key={i} className="flex items-center justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                          <div className="flex items-center gap-2">
                            <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: seg.color }} />
                            <span className="font-bold text-slate-200">{seg.label}</span>
                          </div>
                          <span className="font-mono font-black text-white">
                            {seg.pct}% ({seg.count}x)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  renderCartesianSvg(720, 320, true)
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};