"use client";

import React from "react";
import { hitungRuleBasedBibitSawit } from "./raspiVisionConfig";

export const VisualRaspiVisionHardware: React.FC<{
  tipe: string;
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
  semuaNodes?: { tipe: string; nilaiSensor?: number }[];
  fontScale?: number;
}> = ({ tipe, nilaiSensor = 0, nyala = true, ukuran = "kanvas", semuaNodes, fontScale = 1 }) => {
  const isIkon = ukuran === "ikon";

  // --------------------------------------------------------------------------
  // 1. RASPBERRY PI 4 / 5 SBC (PCB HIJAU, 40-PIN GPIO, BROADCOM, USB3, ETH, CSI)
  // --------------------------------------------------------------------------
  if (tipe === "raspberry_pi_sbc") {
    return (
      <svg
        viewBox="0 0 226 314"
        className={isIkon ? "w-10 h-12" : "w-full h-full"}
      >
        <defs>
          <linearGradient id="raspiGreenPcb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="raspiMetalShield" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        {/* PCB Utama Hijau Vertikal Raspberry Pi 5 */}
        <rect
          x="10"
          y="8"
          width="210"
          height="294"
          rx="10"
          fill="url(#raspiGreenPcb)"
          stroke="#4ade80"
          strokeWidth="1.5"
        />

        {/* 4 Lubang Baut Berbingkai Emas */}
        {[
          [22, 20],
          [176, 20],
          [22, 236],
          [176, 236],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="5" fill="#facc15" stroke="#a16207" strokeWidth="0.9" />
            <circle cx={cx} cy={cy} r="2.6" fill="#0f172a" />
          </g>
        ))}

        {/* Header 40-Pin GPIO Vertikal (2 Kolom x 20 Baris di Sisi Kanan) */}
        <rect x="188" y="18" width="32" height="248" rx="3" fill="#18181b" stroke="#52525b" strokeWidth="1" />
        <text
          x="182"
          y="142"
          textAnchor="middle"
          fontSize="6.5"
          fill="#f8fafc"
          fontFamily="monospace"
          fontWeight="bold"
          transform="rotate(-90 182 142)"
        >
          Raspberry Pi 5 • 40-PIN GPIO
        </text>

        {/* Modul Wi-Fi / Bluetooth Metal Shield (Atas Kiri) */}
        <rect x="34" y="34" width="46" height="42" rx="3" fill="url(#raspiMetalShield)" stroke="#64748b" strokeWidth="1" />
        <circle cx="57" cy="57" r="8" fill="#be123c" opacity="0.9" />
        <ellipse cx="53" cy="47" rx="4" ry="2.2" fill="#15803d" />
        <ellipse cx="61" cy="47" rx="4" ry="2.2" fill="#15803d" />

        {/* Prosesor Broadcom Metal Heatspreader + RAM + RP1 */}
        <rect x="52" y="100" width="52" height="52" rx="4" fill="url(#raspiMetalShield)" stroke="#475569" strokeWidth="1.2" />
        <text x="78" y="123" textAnchor="middle" fontSize="6.5" fill="#1e293b" fontFamily="monospace" fontWeight="bold">
          BROADCOM
        </text>
        <text x="78" y="133" textAnchor="middle" fontSize="5.5" fill="#475569" fontFamily="monospace">
          BCM2712
        </text>

        <rect x="112" y="104" width="36" height="44" rx="2" fill="#0f172a" stroke="#334155" strokeWidth="0.9" />
        <text x="130" y="128" textAnchor="middle" fontSize="5.5" fill="#94a3b8" fontFamily="monospace">LPDDR4X</text>

        <rect x="96" y="176" width="38" height="36" rx="2" fill="#0f172a" stroke="#334155" strokeWidth="0.9" />
        <text x="115" y="196" textAnchor="middle" fontSize="6" fill="#cbd5e1" fontFamily="monospace" fontWeight="bold">RP1</text>

        {/* Port Tepi Kiri: USB-C, 2x Micro-HDMI, & 2x MIPI CAM/DISP */}
        <rect x="6" y="42" width="16" height="24" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <text x="27" y="56" fontSize="5" fill="#fef08a" fontFamily="monospace" fontWeight="bold">USB-C</text>

        <rect x="6" y="92" width="14" height="20" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <rect x="6" y="126" width="14" height="20" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <text x="25" y="122" fontSize="5.5" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">HDMI</text>

        <rect x="14" y="176" width="44" height="10" rx="1" fill="#fde68a" stroke="#92400e" strokeWidth="0.9" />
        <rect x="14" y="196" width="44" height="10" rx="1" fill="#fde68a" stroke="#92400e" strokeWidth="0.9" />
        <text x="36" y="172" textAnchor="middle" fontSize="4.8" fill="#fef08a" fontFamily="monospace">CAM/DISP 0</text>

        {/* Port Tepi Bawah: Gigabit Ethernet, USB 3.0 (Biru), & USB 2.0 */}
        <rect x="20" y="256" width="46" height="52" rx="3" fill="url(#raspiMetalShield)" stroke="#475569" strokeWidth="1.2" />
        <text x="43" y="284" textAnchor="middle" fontSize="6.5" fill="#1e293b" fontFamily="monospace" fontWeight="bold">ETH</text>

        <rect x="92" y="258" width="44" height="50" rx="3" fill="url(#raspiMetalShield)" stroke="#2563eb" strokeWidth="1.4" />
        <rect x="98" y="299" width="32" height="6" fill="#2563eb" />
        <text x="114" y="282" textAnchor="middle" fontSize="6" fill="#1d4ed8" fontFamily="monospace" fontWeight="bold">USB3</text>

        <rect x="146" y="258" width="42" height="50" rx="3" fill="url(#raspiMetalShield)" stroke="#475569" strokeWidth="1.1" />
        <text x="167" y="282" textAnchor="middle" fontSize="6" fill="#1e293b" fontFamily="monospace" fontWeight="bold">USB2</text>

        {/* LED Power & Activity */}
        <circle cx="16" cy="30" r="3" fill={nyala ? "#22c55e" : "#14532d"} />
      </svg>
    );
  }

  // --------------------------------------------------------------------------
  // 2. RASPBERRY PI CAMERA MODULE 3 + KABEL PITA ORANYE (SESUAI FOTO)
  // --------------------------------------------------------------------------
  if (tipe === "raspi_cam_module3") {
    const hijau = Math.max(0, Math.min(100, nilaiSensor));
    const warnaDaun =
      hijau >= 80 ? "#22c55e" : hijau >= 60 ? "#eab308" : "#d97706";

    return (
      <svg
        viewBox="0 0 158 112"
        className={isIkon ? "w-12 h-10" : "w-full h-full"}
      >
        <defs>
          <linearGradient id="csiOrangeRibbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c2410c" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        {/* Kabel Pita Fleksibel Oranye "Camera-Cable-200mm" */}
        <path
          d="M 14 56 C 24 12, 84 10, 96 42"
          fill="none"
          stroke="url(#csiOrangeRibbon)"
          strokeWidth="16"
          strokeLinecap="butt"
        />
        <path
          d="M 14 56 C 24 12, 84 10, 96 42"
          fill="none"
          stroke="#fed7aa"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.55"
        />
        <text x="56" y="21" textAnchor="middle" fontSize="4.6" fill="#fff7ed" fontFamily="monospace" fontWeight="bold">
          Camera-Cable-200mm
        </text>
        {/* Ujung Kontak Emas Konektor CSI */}
        <rect x="6" y="48" width="10" height="16" rx="1" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.9" />

        {/* Papan Modul Kamera Hitam-Emas Pi Cam 3 */}
        <rect
          x="84"
          y="38"
          width="66"
          height="64"
          rx="5"
          fill="#111315"
          stroke="#52525b"
          strokeWidth="1.3"
        />
        {/* 4 Lubang Baut Emas */}
        {[
          [91, 45],
          [143, 45],
          [91, 95],
          [143, 95],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4.2" fill="#d97706" stroke="#fde047" strokeWidth="0.8" />
            <circle cx={cx} cy={cy} r="2" fill="#09090b" />
          </g>
        ))}

        {/* Soket Putih Pita di Atas Modul Kamera */}
        <rect x="97" y="36" width="40" height="9" rx="1" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="0.8" />

        {/* Modul Lensa Autofocus Kotak di Tengah */}
        <rect x="103" y="55" width="28" height="28" rx="3" fill="#18181b" stroke="#64748b" strokeWidth="1.1" />
        <circle cx="117" cy="69" r="9.5" fill="#09090b" stroke="#334155" strokeWidth="1.3" />
        <circle cx="117" cy="69" r="5.2" fill="#0f172a" stroke={warnaDaun} strokeWidth="1.4" />
        <circle cx="115.2" cy="67.2" r="1.6" fill="#bae6fd" opacity="0.85" />

        {/* LED Aktivitas Kamera */}
        <circle cx="139" cy="69" r="2.2" fill={nyala ? "#ef4444" : "#450a0a"} />

        {/* Badge Hasil HSV Hijau Live */}
        {!isIkon && (
          <g>
            <rect x="8" y="84" width="68" height="18" rx="5" fill="#0f172a" stroke={warnaDaun} strokeWidth="1" />
            <text x="42" y="96" textAnchor="middle" fontSize="6.4" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
              Hijau: {hijau}%
            </text>
          </g>
        )}
      </svg>
    );
  }

  // --------------------------------------------------------------------------
  // 3. USB WEBCAM HD (KAPSUL HITAM-SILVER + LENSA CYAN + KLIP DUDUKAN)
  // --------------------------------------------------------------------------
  if (tipe === "usb_webcam_hd") {
    const kering = Math.max(0, Math.min(50, nilaiSensor));
    const warnaStatus =
      kering <= 5 ? "#10b981" : kering <= 15 ? "#f59e0b" : "#ef4444";

    return (
      <svg
        viewBox="0 0 136 112"
        className={isIkon ? "w-12 h-10" : "w-full h-full"}
      >
        <defs>
          <linearGradient id="webcamSilverRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>

        {/* Kabel USB di Sisi Kiri Bawah */}
        <path d="M 16 86 C 34 86, 42 74, 52 68" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

        {/* Klip Dudukan Hitam Webcam */}
        <path
          d="M 52 54 L 84 54 L 94 74 L 78 96 L 44 90 L 58 68 Z"
          fill="#0f172a"
          stroke="#334155"
          strokeWidth="1.2"
        />
        <rect x="44" y="48" width="48" height="16" rx="8" fill="#18181b" stroke="#475569" strokeWidth="1" />

        {/* Bodi Kapsul Utama Webcam (Ring Silver + Muka Hitam) */}
        <rect
          x="14"
          y="12"
          width="108"
          height="38"
          rx="19"
          fill="url(#webcamSilverRim)"
          stroke="#64748b"
          strokeWidth="1.2"
        />
        <rect x="17" y="15" width="102" height="32" rx="16" fill="#111315" />

        {/* Ornamen Belah Ketupat Tengah + Lensa Biru/Cyan */}
        <polygon
          points="68,18 90,31 68,44 46,31"
          fill="#1f2937"
          stroke="#475569"
          strokeWidth="0.9"
        />
        <circle cx="68" cy="31" r="10.5" fill="#09090b" stroke="#64748b" strokeWidth="1.2" />
        <circle cx="68" cy="31" r="7" fill="#0e7490" stroke="#38bdf8" strokeWidth="1.2" />
        <circle cx="68" cy="31" r="3.4" fill="#020617" />
        <circle cx="66" cy="29" r="1.4" fill="#e0f2fe" />

        {/* Ikon Indikator Lampu & Daya di Kiri-Kanan Lensa */}
        <circle cx="38" cy="34" r="1.8" fill={nyala ? "#38bdf8" : "#334155"} />
        <circle cx="96" cy="34" r="2" fill={nyala ? "#22c55e" : "#450a0a"} />

        {/* Badge Persentase Kering/Rusak */}
        {!isIkon && (
          <g>
            <rect x="64" y="92" width="66" height="16" rx="4" fill="#0f172a" stroke={warnaStatus} strokeWidth="1" />
            <text x="97" y="102.5" textAnchor="middle" fontSize="6" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
              Kering: {kering}%
            </text>
          </g>
        )}
      </svg>
    );
  }

  // --------------------------------------------------------------------------
  // 4. LCD TFT TOUCHSCREEN 3.5" (BINGKAI PERAK + 4 TELINGA BAUT BIRU + LIVE UI)
  // --------------------------------------------------------------------------
  const nodeCam = semuaNodes?.find((n) => n.tipe === "raspi_cam_module3");
  const nodeUsb = semuaNodes?.find((n) => n.tipe === "usb_webcam_hd");
  const pHijau = nodeCam?.nilaiSensor ?? 85;
  const pKering = nodeUsb?.nilaiSensor ?? 3;
  const jPelepah = Math.max(1, Math.round(nilaiSensor || 7));
  const hasil = hitungRuleBasedBibitSawit(pHijau, pKering, jPelepah, 6);

  const warnaBadge =
    hasil.kategori === "BAIK"
      ? "#10b981"
      : hasil.kategori === "SEDANG"
      ? "#f59e0b"
      : "#ef4444";

  return (
    <svg
      viewBox="0 0 184 124"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      {/* 4 Telinga Baut PCB Biru di Sudut (Persis Foto LCD TFT) */}
      {[
        [12, 10],
        [172, 10],
        [12, 106],
        [172, 106],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <rect x={cx - 7} y={cy - 7} width="14" height="14" rx="3" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="0.8" />
          <circle cx={cx} cy={cy} r="4" fill="#e2e8f0" stroke="#475569" strokeWidth="0.7" />
          <line x1={cx - 2.2} y1={cy} x2={cx + 2.2} y2={cy} stroke="#334155" strokeWidth="1" />
          <line x1={cx} y1={cy - 2.2} x2={cx} y2={cy + 2.2} stroke="#334155" strokeWidth="1" />
        </g>
      ))}

      {/* Bingkai Logam Perak Layar TFT */}
      <rect
        x="8"
        y="12"
        width="168"
        height="92"
        rx="3"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      {/* Bezel Hitam Dalam */}
      <rect x="13" y="16" width="158" height="84" rx="2" fill="#09090b" />

      {/* Pita Fleksibel Kuning Bawah + Kode AA1031-5 */}
      <rect x="82" y="102" width="20" height="7" rx="1" fill="#eab308" stroke="#a16207" strokeWidth="0.8" />
      <text x="148" y="99" fontSize="4.2" fill="#94a3b8" fontFamily="monospace">
        AA1031-5
      </text>

      {/* Isi Layar LCD TFT: Logo Raspberry Pi saat OFF/Ikon, Live Rule-Based Scoring saat ON */}
      {isIkon || !nyala ? (
        <g>
          <rect x="16" y="19" width="152" height="75" fill="#f8fafc" />
          <circle cx="92" cy="60" r="14" fill="#be123c" />
          <ellipse cx="86" cy="43" rx="6" ry="3.5" fill="#22c55e" />
          <ellipse cx="98" cy="43" rx="6" ry="3.5" fill="#22c55e" />
          <text x="92" y="86" textAnchor="middle" fontSize="6" fill="#334155" fontFamily="monospace" fontWeight="bold">
            TFT 3.5&quot; TOUCH
          </text>
        </g>
      ) : (
        <g>
          <rect x="16" y="19" width="152" height="75" fill="#061224" />
          {/* Header Layar */}
          <rect x="16" y="19" width="152" height="14" fill="#0f2942" />
          <text x="21" y="28.5" fontSize="5.4" fill="#38bdf8" fontFamily="monospace" fontWeight="bold">
            QC BIBIT SAWIT • RULE-BASED
          </text>

          {/* Kartu Skor Akhir Besar di Kiri */}
          <rect x="21" y="37" width="60" height="51" rx="4" fill="#0f172a" stroke={warnaBadge} strokeWidth="1.2" />
          <text x="51" y="47" textAnchor="middle" fontSize="4.8" fill="#94a3b8" fontFamily="monospace">
            SKOR AKHIR
          </text>
          <text x="51" y="67" textAnchor="middle" fontSize="15" fill="#ffffff" fontFamily="monospace" fontWeight="bold">
            {hasil.sAkhir}
          </text>
          <rect x="28" y="73" width="46" height="11" rx="3" fill={warnaBadge} />
          <text x="51" y="81" textAnchor="middle" fontSize="5.8" fill="#020617" fontFamily="monospace" fontWeight="bold">
            {hasil.kategori}
          </text>

          {/* 3 Parameter Live di Kanan */}
          <text x="88" y="47" fontSize="5.4" fill="#4ade80" fontFamily="monospace" fontWeight="bold">
            Hijau  : {pHijau}% ({hasil.sWarna})
          </text>
          <text x="88" y="59" fontSize="5.4" fill="#fbbf24" fontFamily="monospace" fontWeight="bold">
            Kering : {pKering}% ({hasil.sFisik})
          </text>
          <text x="88" y="71" fontSize="5.4" fill="#38bdf8" fontFamily="monospace" fontWeight="bold">
            Pelepah: {jPelepah} ({hasil.sPelepah})
          </text>
          <text x="88" y="84" fontSize="4.8" fill="#cbd5e1" fontFamily="monospace">
            DB: SQLite3 + Flask OK
          </text>
        </g>
      )}
    </svg>
  );
};