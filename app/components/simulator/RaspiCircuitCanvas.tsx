"use client";

import React, { useEffect, useRef, useState } from "react";
import { Trash2, Zap } from "lucide-react";
import { ambilLayoutRaspiVision } from "./raspiVisionConfig";
import { TitikPinFisik } from "./pinoutDefinitions";
import { VisualRaspiVisionHardware } from "./RaspiVisionHardwareVisuals";
import { FullscreenAndScreenshotControls } from "./CanvasFullscreenAndScreenshotBar";
import { isRaspiBoardType, ItemPaletRaspi } from "./RaspiComponentPalette";

export interface RaspiNode {
  id: string;
  tipe: string;
  label: string;
  x: number;
  y: number;
}

export interface RaspiWire {
  id: string;
  dariId: string;
  pinAsal: string;
  keId: string;
  pinTujuan: string;
  warna: string;
}

const WARNA_KABEL = [
  { nama: "Oranye", hex: "#f97316" },
  { nama: "Biru", hex: "#38bdf8" },
  { nama: "Hijau", hex: "#22c55e" },
  { nama: "Kuning", hex: "#eab308" },
  { nama: "Merah", hex: "#ef4444" },
  { nama: "Ungu", hex: "#a855f7" },
];

export function ambilLayoutNodeRaspi(tipe: string): {
  lebar: number;
  tinggi: number;
  pins: TitikPinFisik[];
} {
  const tipeLookup = isRaspiBoardType(tipe) ? "raspberry_pi_sbc" : tipe;
  const layoutUtama = ambilLayoutRaspiVision(tipeLookup);
  if (layoutUtama) return layoutUtama;

  if (tipe === "raspi_led") {
    return {
      lebar: 86,
      tinggi: 82,
      pins: [
        { idPin: "ANODA", nomorPin: 1, nama: "Anoda (+) -> ke GPIO", x: 30, y: 74, sisi: "bawah", kategori: "GPIO", keterangan: "Hubungkan ke GPIO17/27/18" },
        { idPin: "KATODA", nomorPin: 2, nama: "Katoda (-) -> ke GND", x: 56, y: 74, sisi: "bawah", kategori: "GND", keterangan: "Hubungkan ke Ground" },
      ],
    };
  }
  if (tipe === "raspi_buzzer") {
    return {
      lebar: 90,
      tinggi: 82,
      pins: [
        { idPin: "SIG", nomorPin: 1, nama: "Signal (+) -> ke GPIO", x: 32, y: 74, sisi: "bawah", kategori: "GPIO", keterangan: "Hubungkan ke pin GPIO" },
        { idPin: "GND", nomorPin: 2, nama: "GND (-)", x: 58, y: 74, sisi: "bawah", kategori: "GND", keterangan: "Hubungkan ke Ground" },
      ],
    };
  }
  return {
    lebar: 96,
    tinggi: 84,
    pins: [
      { idPin: "IN", nomorPin: 1, nama: "Relay IN -> ke GPIO", x: 32, y: 76, sisi: "bawah", kategori: "GPIO", keterangan: "Kontrol Relay dari GPIO" },
      { idPin: "GND", nomorPin: 2, nama: "Relay GND", x: 64, y: 76, sisi: "bawah", kategori: "GND", keterangan: "Ground Relay" },
    ],
  };
}

const VisualAktuatorGpio: React.FC<{ tipe: string; aktif: boolean }> = ({ tipe, aktif }) => {
  if (tipe === "raspi_led") {
    return (
      <svg viewBox="0 0 86 82" className="w-full h-full">
        {aktif && <circle cx="43" cy="30" r="24" fill="#ef4444" opacity="0.28" />}
        <path d="M 31 46 L 31 28 A 12 12 0 0 1 55 28 L 55 46 Z" fill={aktif ? "#ef4444" : "#7f1d1d"} stroke="#fca5a5" strokeWidth="1.5" />
        <rect x="27" y="46" width="32" height="6" rx="2" fill={aktif ? "#f87171" : "#450a0a"} />
        <line x1="30" y1="52" x2="30" y2="70" stroke="#cbd5e1" strokeWidth="2.5" />
        <line x1="56" y1="52" x2="56" y2="70" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="43" y="65" textAnchor="middle" fontSize="8" fill={aktif ? "#fef08a" : "#94a3b8"} fontFamily="monospace" fontWeight="bold">
          {aktif ? "ON" : "OFF"}
        </text>
      </svg>
    );
  }
  if (tipe === "raspi_buzzer") {
    return (
      <svg viewBox="0 0 90 82" className="w-full h-full">
        <circle cx="45" cy="34" r="22" fill="#18181b" stroke={aktif ? "#facc15" : "#52525b"} strokeWidth="2" />
        <circle cx="45" cy="34" r="6" fill="#09090b" stroke="#94a3b8" strokeWidth="1.2" />
        {aktif && (
          <circle cx="45" cy="34" r="26" fill="none" stroke="#facc15" strokeWidth="1.5" strokeDasharray="4 3">
            <animate attributeName="r" values="20;28;20" dur="0.7s" repeatCount="indefinite" />
          </circle>
        )}
        <line x1="32" y1="56" x2="32" y2="70" stroke="#ef4444" strokeWidth="2.5" />
        <line x1="58" y1="56" x2="58" y2="70" stroke="#94a3b8" strokeWidth="2.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 84" className="w-full h-full">
      <rect x="12" y="10" width="72" height="52" rx="5" fill="#1e3a8a" stroke={aktif ? "#34d399" : "#60a5fa"} strokeWidth="1.6" />
      <rect x="22" y="18" width="52" height="28" rx="3" fill="#0284c7" stroke="#bae6fd" strokeWidth="1" />
      <text x="48" y="34" textAnchor="middle" fontSize="8" fill="#ffffff" fontFamily="monospace" fontWeight="bold">
        RELAY 5V
      </text>
      <circle cx="24" cy="53" r="3" fill={aktif ? "#22c55e" : "#14532d"} />
      <text x="54" y="56" textAnchor="middle" fontSize="7" fill={aktif ? "#6ee7b7" : "#cbd5e1"} fontFamily="monospace" fontWeight="bold">
        {aktif ? "AKTIF" : "STANDBY"}
      </text>
      <line x1="32" y1="62" x2="32" y2="74" stroke="#eab308" strokeWidth="2.5" />
      <line x1="64" y1="62" x2="64" y2="74" stroke="#94a3b8" strokeWidth="2.5" />
    </svg>
  );
};

export const RaspiCircuitCanvas: React.FC<{
  nodes: RaspiNode[];
  setNodes: React.Dispatch<React.SetStateAction<RaspiNode[]>>;
  wires: RaspiWire[];
  setWires: React.Dispatch<React.SetStateAction<RaspiWire[]>>;
  gpioState: Record<string, boolean>;
  sedangJalan: boolean;
  persenHijau: number;
  persenKering: number;
  jumlahPelepah: number;
  fontScale?: number;
  onLog: (pesan: string) => void;
}> = ({
  nodes,
  setNodes,
  wires,
  setWires,
  gpioState,
  sedangJalan,
  persenHijau,
  persenKering,
  jumlahPelepah,
  fontScale = 1,
  onLog,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const [warnaKabel, setWarnaKabel] = useState<string>("#22c55e");
  const [dragId, setDragId] = useState<string | null>(null);
  const dragOffset = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [tarikDari, setTarikDari] = useState<{ nodeId: string; pin: TitikPinFisik } | null>(null);
  const [kursor, setKursor] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoverPinPopup, setHoverPinPopup] = useState<{
    x: number;
    y: number;
    nodeLabel: string;
    pin: TitikPinFisik;
  } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTarikDari(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const raspiBoards = nodes.filter((n) => isRaspiBoardType(n.tipe));

  const getPinAbs = (node: RaspiNode, pinId: string) => {
    const lay = ambilLayoutNodeRaspi(node.tipe);
    const p = lay.pins.find((x) => x.idPin === pinId) || lay.pins[0];
    return { x: node.x + (p?.x ?? 0), y: node.y + (p?.y ?? 0) + 20 };
  };

  const cekKoneksiKeRaspi = (nodeId: string) => {
    const isBoardIni = raspiBoards.some((b) => b.id === nodeId);
    if (isBoardIni) return { wired: true, pinRaspi: [] as string[] };
    const pinRaspi: string[] = [];
    for (const w of wires) {
      if (raspiBoards.some((b) => b.id === w.dariId) && w.keId === nodeId) pinRaspi.push(w.pinAsal);
      if (raspiBoards.some((b) => b.id === w.keId) && w.dariId === nodeId) pinRaspi.push(w.pinTujuan);
    }
    return { wired: pinRaspi.length > 0, pinRaspi };
  };

  const getMousePos = (e: React.MouseEvent) => {
    const el = innerRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    return { x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top) };
  };

  const handleDropKomponen = (e: React.DragEvent) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData("application/raspi-item");
    if (!raw || !innerRef.current) return;
    try {
      const item: ItemPaletRaspi = JSON.parse(raw);
      const rect = innerRef.current.getBoundingClientRect();
      const xDrop = Math.max(10, Math.round((e.clientX - rect.left - 50) / 5) * 5);
      const yDrop = Math.max(15, Math.round((e.clientY - rect.top - 30) / 5) * 5);
      const count = nodes.filter((n) => n.tipe === item.tipe).length + 1;
      setNodes((prev) => [
        ...prev,
        {
          id: `${item.tipe}-${Date.now()}`,
          tipe: item.tipe,
          label: count > 1 ? `${item.label} #${count}` : item.label,
          x: xDrop,
          y: yDrop,
        },
      ]);
      onLog(`[DROP] ${item.label} ditambahkan ke kanvas pada (${xDrop}, ${yDrop}).`);
    } catch {
      // Abaikan payload non-komponen
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragId && !tarikDari) return;
    const pos = getMousePos(e);
    if (tarikDari) setKursor(pos);
    if (dragId) {
      setNodes((prev) =>
        prev.map((n) =>
          n.id === dragId
            ? {
                ...n,
                x: Math.max(8, Math.round((pos.x - dragOffset.current.x) / 5) * 5),
                y: Math.max(12, Math.round((pos.y - dragOffset.current.y) / 5) * 5),
              }
            : n
        )
      );
    }
  };

  const handleKlikPin = (e: React.MouseEvent, node: RaspiNode, pin: TitikPinFisik) => {
    e.stopPropagation();
    if (!tarikDari) {
      setTarikDari({ nodeId: node.id, pin });
      setKursor(getPinAbs(node, pin.idPin));
      return;
    }
    if (tarikDari.nodeId === node.id && tarikDari.pin.idPin === pin.idPin) {
      setTarikDari(null);
      return;
    }
    const wireBaru: RaspiWire = {
      id: `rw-${Date.now()}`,
      dariId: tarikDari.nodeId,
      pinAsal: tarikDari.pin.idPin,
      keId: node.id,
      pinTujuan: pin.idPin,
      warna: warnaKabel,
    };
    setWires((prev) => [...prev, wireBaru]);
    onLog(`[WIRING] Kabel terpasang: ${tarikDari.pin.idPin} -> ${pin.idPin}`);
    setTarikDari(null);
  };

  const semuaNodesUntukTft = [
    { tipe: "raspi_cam_module3", nilaiSensor: persenHijau },
    { tipe: "usb_webcam_hd", nilaiSensor: persenKering },
    { tipe: "lcd_tft_touch_35", nilaiSensor: jumlahPelepah },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 space-y-2.5">
      {/* TOOLBAR WARNA KABEL + FULLSCREEN/SS */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-black text-emerald-400 uppercase flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" /> Kanvas Rangkaian ({nodes.length} Komponen)
          </span>
          <div className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold">Warna Kabel:</span>
            {WARNA_KABEL.map((w) => (
              <button
                key={w.hex}
                type="button"
                title={w.nama}
                onClick={() => setWarnaKabel(w.hex)}
                className={`w-4 h-4 rounded-full cursor-pointer border-2 ${
                  warnaKabel === w.hex ? "border-white scale-110" : "border-transparent"
                }`}
                style={{ backgroundColor: w.hex }}
              />
            ))}
          </div>
        </div>

        <FullscreenAndScreenshotControls
          fullscreenRef={outerRef}
          screenshotRef={innerRef}
          namaFilePrefix="rangkaian_raspberry_pi"
          labelArea="Rangkaian"
          warnaLatarScreenshot="#050b14"
        />
      </div>

      {/* BAR DAFTAR KABEL TERPASANG */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-slate-800 rounded-xl px-2.5 py-1.5 text-[10px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-emerald-400 font-bold">Kabel ({wires.length}):</span>
          {wires.map((w, idx) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                setWires((prev) => prev.filter((x) => x.id !== w.id));
                onLog(`[WIRING] Kabel #${idx + 1} (${w.pinAsal} -> ${w.pinTujuan}) dilepas.`);
              }}
              title="Klik untuk melepas kabel ini"
              className="px-2 py-0.5 rounded-full bg-slate-900 hover:bg-rose-900/60 border border-slate-700 text-slate-200 font-mono flex items-center gap-1 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: w.warna }} />
              {w.pinAsal}→{w.pinTujuan} ×
            </button>
          ))}
        </div>
        <span className="text-amber-300 font-mono font-bold">
          {tarikDari
            ? `⚡ Menarik dari ${tarikDari.pin.idPin} — klik pin tujuan (Esc batal)`
            : "Arahkan kursor ke titik pin untuk melihat popup info pin"}
        </span>
      </div>

      {/* MEJA KANVAS RANGKAIAN (MENERIMA DRAG & DROP DARI GUDANG KOMPONEN) */}
      <div
        ref={outerRef}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropKomponen}
        className="w-full h-[410px] overflow-auto rounded-2xl border border-slate-800 bg-[#050b14]"
        style={{
          backgroundImage: "radial-gradient(#1e293b 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={() => setDragId(null)}
        onMouseLeave={() => {
          setDragId(null);
          setHoverPinPopup(null);
        }}
        onClick={() => setTarikDari(null)}
      >
        <div ref={innerRef} className="relative min-w-[700px] min-h-[395px] w-full h-full select-none">
          {/* LAYER SVG KABEL */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20">
            {wires.map((w) => {
              const nA = nodes.find((n) => n.id === w.dariId);
              const nB = nodes.find((n) => n.id === w.keId);
              if (!nA || !nB) return null;
              const p1 = getPinAbs(nA, w.pinAsal);
              const p2 = getPinAbs(nB, w.pinTujuan);
              const midX = Math.round((p1.x + p2.x) / 2);
              const d = `M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${p2.y} L ${p2.x} ${p2.y}`;
              return (
                <g key={w.id}>
                  <path d={d} fill="none" stroke="#020617" strokeWidth="5.5" strokeLinejoin="round" opacity="0.6" />
                  <path d={d} fill="none" stroke={w.warna} strokeWidth="2.8" strokeLinejoin="round" />
                  <circle cx={p1.x} cy={p1.y} r="3.2" fill={w.warna} stroke="#ffffff" strokeWidth="1" />
                  <circle cx={p2.x} cy={p2.y} r="3.2" fill={w.warna} stroke="#ffffff" strokeWidth="1" />
                </g>
              );
            })}

            {tarikDari &&
              (() => {
                const nAsal = nodes.find((n) => n.id === tarikDari.nodeId);
                if (!nAsal) return null;
                const p1 = getPinAbs(nAsal, tarikDari.pin.idPin);
                const midX = Math.round((p1.x + kursor.x) / 2);
                const d = `M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${kursor.y} L ${kursor.x} ${kursor.y}`;
                return (
                  <path d={d} fill="none" stroke={warnaKabel} strokeWidth="2.5" strokeDasharray="6 4" />
                );
              })()}
          </svg>

          {/* LAYER KOMPONEN */}
          {nodes.map((node) => {
            const layout = ambilLayoutNodeRaspi(node.tipe);
            const { wired, pinRaspi } = cekKoneksiKeRaspi(node.id);
            const isRaspi = isRaspiBoardType(node.tipe);
            const isAktuatorGpio =
              node.tipe === "raspi_led" ||
              node.tipe === "raspi_buzzer" ||
              node.tipe === "raspi_relay";

            const gpioMenyala =
              sedangJalan &&
              pinRaspi.some((pId) => Boolean(gpioState[pId]) || pId.startsWith("5V") || pId.startsWith("3V3"));

            const nilaiKomponen =
              node.tipe === "raspi_cam_module3"
                ? persenHijau
                : node.tipe === "usb_webcam_hd"
                ? persenKering
                : node.tipe === "lcd_tft_touch_35"
                ? jumlahPelepah
                : 1;

            const nyalaEfektif = isRaspi
              ? sedangJalan
              : isAktuatorGpio
              ? gpioMenyala
              : sedangJalan && wired;

            return (
              <div
                key={node.id}
                style={{ left: node.x, top: node.y, width: layout.lebar }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  const pos = getMousePos(e);
                  dragOffset.current = { x: pos.x - node.x, y: pos.y - node.y };
                  setDragId(node.id);
                }}
                className={`absolute rounded-2xl cursor-move z-10 border ${
                  nyalaEfektif
                    ? "border-emerald-500/60 bg-slate-900/50"
                    : "border-slate-700/70 bg-slate-950/60 opacity-80"
                }`}
              >
                <div className="h-[20px] px-2 flex items-center justify-between text-[9px] font-bold bg-slate-950/90 rounded-t-2xl border-b border-slate-800">
                  <span className="truncate text-amber-300">{node.label}</span>
                  <div className="flex items-center gap-1">
                    <span
                      className={`px-1.5 rounded text-[8px] font-black ${
                        isRaspi
                          ? sedangJalan
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-700 text-slate-300"
                          : wired
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-rose-500/20 text-rose-300"
                      }`}
                    >
                      {isRaspi ? (sedangJalan ? "RUN" : "STOP") : wired ? "WIRED" : "UNWIRED"}
                    </span>
                    <button
                      type="button"
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        setNodes((prev) => prev.filter((x) => x.id !== node.id));
                        setWires((prev) => prev.filter((w) => w.dariId !== node.id && w.keId !== node.id));
                      }}
                      className="text-rose-400 hover:text-rose-200 cursor-pointer"
                      title="Hapus komponen"
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>

                <div style={{ width: layout.lebar, height: layout.tinggi }} className="relative">
                  {isAktuatorGpio ? (
                    <VisualAktuatorGpio tipe={node.tipe} aktif={gpioMenyala} />
                  ) : (
                    <VisualRaspiVisionHardware
                      tipe={isRaspi ? "raspberry_pi_sbc" : node.tipe}
                      nilaiSensor={nilaiKomponen}
                      nyala={nyalaEfektif}
                      ukuran="kanvas"
                      semuaNodes={semuaNodesUntukTft} fontScale={fontScale}
                    />
                  )}

                  {/* Titik-Titik Pin Interaktif + Trigger Popup Tooltip */}
                  {layout.pins.map((pin) => {
                    const isGpioHigh = isRaspi && Boolean(gpioState[pin.idPin]);
                    const warnaTitik =
                      isGpioHigh
                        ? "#4ade80"
                        : pin.kategori === "POWER"
                        ? "#ef4444"
                        : pin.kategori === "GND"
                        ? "#64748b"
                        : pin.kategori === "SPI"
                        ? "#eab308"
                        : pin.kategori === "UART"
                        ? "#38bdf8"
                        : "#10b981";

                    return (
                      <button
                        key={pin.idPin}
                        type="button"
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => handleKlikPin(e, node, pin)}
                        onMouseEnter={() => {
                          const abs = getPinAbs(node, pin.idPin);
                          setHoverPinPopup({ x: abs.x, y: abs.y, nodeLabel: node.label, pin });
                        }}
                        onMouseLeave={() => setHoverPinPopup(null)}
                        style={{
                          left: pin.x - 4.5,
                          top: pin.y - 4.5,
                          backgroundColor: warnaTitik,
                        }}
                        className="absolute w-[9px] h-[9px] rounded-full border border-white/80 hover:scale-150 transition-transform cursor-crosshair z-30 after:content-[''] after:absolute after:-inset-1.5"
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* POPUP TOOLTIP MENGAMBANG SAAT KURSOR DEKAT PIN (MIRIP IOT SIMULATOR) */}
          {hoverPinPopup && (
            <div
              style={{
                left: Math.min(520, Math.max(10, hoverPinPopup.x + 14)),
                top: Math.max(8, hoverPinPopup.y - 48),
              }}
              className="absolute z-50 pointer-events-none bg-slate-950/95 border border-emerald-400/80 rounded-xl px-2.5 py-1.5 shadow-2xl min-w-[175px] max-w-[230px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-black text-amber-300">
                  #{hoverPinPopup.pin.nomorPin} {hoverPinPopup.pin.idPin}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px] font-black">
                  {hoverPinPopup.pin.kategori}
                </span>
              </div>
              <div className="text-[10px] font-bold text-white leading-tight mt-0.5">
                {hoverPinPopup.pin.nama}
              </div>
              <div className="text-[9px] text-slate-400 leading-tight mt-0.5">
                {hoverPinPopup.pin.keterangan}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};