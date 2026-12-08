// app/components/simulator/raspiVisionConfig.ts
import { TitikPinFisik } from "./pinoutDefinitions";

export const DAFTAR_TIPE_RASPI_VISION = [
  "raspberry_pi_sbc",
  "raspi_cam_module3",
  "usb_webcam_hd",
  "lcd_tft_touch_35",
] as const;

export function apakahRaspiVisionHardware(tipe: string): boolean {
  return (DAFTAR_TIPE_RASPI_VISION as readonly string[]).includes(tipe);
}

export const PALET_RASPI_VISION: {
  tipe: string;
  label: string;
  kategori: string;
  subKategoriSensor?: string;
  defaultSensor?: number;
  defaultResistor?: number;
}[] = [
  {
    tipe: "raspberry_pi_sbc",
    label: "Raspberry Pi 4/5 SBC (Python)",
    kategori: "Mikrokontroler",
    defaultSensor: 1,
  },
  {
    tipe: "raspi_cam_module3",
    label: "Pi Camera Module 3 CSI (HSV)",
    kategori: "Sensor",
    subKategoriSensor: "Kamera & Vision AI",
    defaultSensor: 85,
  },
  {
    tipe: "usb_webcam_hd",
    label: "USB Webcam HD (Kerusakan Daun)",
    kategori: "Sensor",
    subKategoriSensor: "Kamera & Vision AI",
    defaultSensor: 3,
  },
  {
    tipe: "lcd_tft_touch_35",
    label: "LCD TFT Touchscreen 3.5\" (HDMI/SPI)",
    kategori: "Aktuator & Motor",
    defaultSensor: 7,
  },
];

// ============================================================================
// RUMUS EKSAK RULE-BASED SCORING BIBIT KELAPA SAWIT (TABEL 3.4 - 3.7 PA)
// ============================================================================
export function hitungRuleBasedBibitSawit(
  persenHijau: number,
  persenKering: number,
  jumlahPelepah: number,
  acuanPelepah = 6
) {
  const sWarna = persenHijau >= 80 ? 100 : persenHijau >= 60 ? 70 : 40;
  const sFisik = persenKering <= 5 ? 100 : persenKering <= 15 ? 70 : 40;
  const sPelepah =
    jumlahPelepah >= acuanPelepah
      ? 100
      : jumlahPelepah === acuanPelepah - 1
      ? 70
      : 40;

  const sDaun = 0.5 * sWarna + 0.5 * sFisik;
  const sAkhir = Math.round((0.6 * sDaun + 0.4 * sPelepah) * 10) / 10;
  const kategori: "BAIK" | "SEDANG" | "BURUK" =
    sAkhir >= 80 ? "BAIK" : sAkhir >= 60 ? "SEDANG" : "BURUK";

  return { sWarna, sFisik, sPelepah, sDaun, sAkhir, kategori };
}

// ============================================================================
// 1. PINOUT FISIK 4 PERANGKAT BARU (RASPBERRY PI, CSI CAM, USB CAM, LCD TFT)
// ============================================================================
export function ambilLayoutRaspiVision(tipe: string): {
  lebar: number;
  tinggi: number;
  fungsiUtama: string;
  pins: TitikPinFisik[];
} | null {
  if (tipe === "raspberry_pi_sbc") {
    return {
      lebar: 196,
      tinggi: 136,
      fungsiUtama:
        "Raspberry Pi 4/5 SBC — Menjalankan Python 3, OpenCV HSV, Picamera2, SQLite3 & Flask Dashboard",
      pins: [
        {
          idPin: "GPIO_5V",
          nomorPin: 1,
          nama: "Pin 2: 5V Power (Header 40-Pin)",
          x: 34,
          y: 12,
          sisi: "atas",
          kategori: "POWER",
          keterangan: "Catu daya 5V untuk LCD TFT / modul eksternal",
        },
        {
          idPin: "GPIO_GND",
          nomorPin: 2,
          nama: "Pin 6: GND (Header 40-Pin)",
          x: 62,
          y: 12,
          sisi: "atas",
          kategori: "GND",
          keterangan: "Ground 0V sistem Raspberry Pi",
        },
        {
          idPin: "SPI_TFT",
          nomorPin: 3,
          nama: "SPI0 / GPIO TFT (Touchscreen)",
          x: 96,
          y: 12,
          sisi: "atas",
          kategori: "SPI",
          keterangan: "Antarmuka SPI/Touch ke Layar LCD TFT 3.5 inci",
        },
        {
          idPin: "HDMI0",
          nomorPin: 4,
          nama: "Port Micro-HDMI 0 (Display)",
          x: 78,
          y: 126,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Output video HDMI ke Layar LCD TFT Touchscreen",
        },
        {
          idPin: "CSI0",
          nomorPin: 5,
          nama: "Port MIPI CSI-0 (Camera Ribbon)",
          x: 132,
          y: 126,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Konektor kabel pita CSI untuk Raspberry Pi Camera Module 3",
        },
        {
          idPin: "USB3",
          nomorPin: 6,
          nama: "Port USB 3.0 (Webcam / Periferal)",
          x: 186,
          y: 52,
          sisi: "kanan",
          kategori: "UART",
          keterangan: "Port USB 3.0 untuk USB Webcam HD",
        },
      ],
    };
  }

  if (tipe === "raspi_cam_module3") {
    return {
      lebar: 158,
      tinggi: 112,
      fungsiUtama:
        "Raspberry Pi Camera Module 3 (12MP IMX708) — Pengambilan citra daun bibit kelapa sawit via port CSI",
      pins: [
        {
          idPin: "CSI_RIBBON",
          nomorPin: 1,
          nama: "Kabel Pita MIPI CSI (200mm)",
          x: 14,
          y: 56,
          sisi: "kiri",
          kategori: "GPIO",
          keterangan: "Hubungkan ke port CSI0 pada Raspberry Pi",
        },
      ],
    };
  }

  if (tipe === "usb_webcam_hd") {
    return {
      lebar: 136,
      tinggi: 112,
      fungsiUtama:
        "USB Webcam HD 1080p — Alternatif kamera USB untuk deteksi kerusakan/daun kering via OpenCV",
      pins: [
        {
          idPin: "USB_OUT",
          nomorPin: 1,
          nama: "Kabel USB-A (Video UVC)",
          x: 16,
          y: 86,
          sisi: "kiri",
          kategori: "UART",
          keterangan: "Hubungkan ke port USB3 pada Raspberry Pi",
        },
      ],
    };
  }

  if (tipe === "lcd_tft_touch_35") {
    return {
      lebar: 184,
      tinggi: 124,
      fungsiUtama:
        "Layar LCD TFT Touchscreen 3.5\" — Menampilkan hasil citra, skor Rule-Based Scoring & input jumlah pelepah",
      pins: [
        {
          idPin: "HDMI_IN",
          nomorPin: 1,
          nama: "Input Display HDMI / DSI",
          x: 52,
          y: 116,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Hubungkan ke HDMI0 pada Raspberry Pi",
        },
        {
          idPin: "TOUCH_SPI",
          nomorPin: 2,
          nama: "Touchscreen SPI / GPIO",
          x: 126,
          y: 116,
          sisi: "bawah",
          kategori: "SPI",
          keterangan: "Hubungkan ke SPI_TFT pada Raspberry Pi",
        },
      ],
    };
  }

  return null;
}

// ============================================================================
// 2. SLIDER INSPECTOR KANAN UNTUK 4 PERANGKAT BARU
// ============================================================================
export function ambilRentangRaspiVision(tipe: string): {
  punyaSlider: boolean;
  labelParameter: string;
  catatanFisik: string;
  min: number;
  max: number;
  step: number;
  satuan: string;
  defaultVal: number;
} | null {
  if (tipe === "raspberry_pi_sbc") {
    return {
      punyaSlider: false,
      labelParameter: "RASPBERRY PI 4/5 SBC (PYTHON 3 + OPENCV)",
      min: 0,
      max: 1,
      step: 1,
      satuan: "",
      defaultVal: 1,
      catatanFisik:
        "Menjalankan Raspberry Pi OS, OpenCV HSV, Rule-Based Scoring, SQLite3 & Flask Web Dashboard.",
    };
  }
  if (tipe === "raspi_cam_module3") {
    return {
      punyaSlider: true,
      labelParameter: "PERSENTASE WARNA HIJAU DAUN (HSV)",
      min: 0,
      max: 100,
      step: 1,
      satuan: "%",
      defaultVal: 85,
      catatanFisik:
        "Tabel 3.4 PA: ≥ 80% Hijau Normal (Skor 100) | 60–79% Sebagian Menguning (Skor 70) | < 60% Dominan Menguning (Skor 40).",
    };
  }
  if (tipe === "usb_webcam_hd") {
    return {
      punyaSlider: true,
      labelParameter: "PERSENTASE DAUN KERING / RUSAK (HSV)",
      min: 0,
      max: 50,
      step: 1,
      satuan: "%",
      defaultVal: 3,
      catatanFisik:
        "Tabel 3.5 PA: ≤ 5% Normal (Skor 100) | 6–15% Rusak Ringan (Skor 70) | > 15% Rusak Berat (Skor 40).",
    };
  }
  if (tipe === "lcd_tft_touch_35") {
    return {
      punyaSlider: true,
      labelParameter: "INPUT JUMLAH PELEPAH BIBIT (ACUAN: 6)",
      min: 1,
      max: 12,
      step: 1,
      satuan: " pelepah",
      defaultVal: 7,
      catatanFisik:
        "Tabel 3.6 PA: ≥ 6 Pelepah (Skor 100) | 5 Pelepah (Skor 70) | ≤ 4 Pelepah (Skor 40). Skor akhir tampil langsung di layar LCD TFT!",
    };
  }
  return null;
}