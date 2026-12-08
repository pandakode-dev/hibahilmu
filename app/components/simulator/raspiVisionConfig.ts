// app/components/simulator/raspiVisionConfig.ts
import { TitikPinFisik } from "./pinoutDefinitions";

export const DAFTAR_TIPE_RASPI_VISION = [
  "raspberry_pi_sbc",
  "raspi_cam_module3",
  "usb_webcam_hd",
  "lcd_tft_touch_35",
  "lcd_tft_touch_50",
  "lcd_tft_touch_70",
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
    label: "Raspberry Pi 5 SBC (40-Pin GPIO)",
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
// DEFINISI 40 PIN GPIO RASPBERRY PI 5 (PIN 1 - PIN 40 PERSIS DIAGRAM ASLI)
// ============================================================================
const RASPI_40_GPIO_SPEC: {
  no: number;
  id: string;
  nama: string;
  kat: TitikPinFisik["kategori"];
  ket: string;
}[] = [
  { no: 1, id: "3V3_1", nama: "Pin 1: 3V3 Power", kat: "POWER", ket: "Catu daya 3.3V DC" },
  { no: 2, id: "5V_1", nama: "Pin 2: 5V Power", kat: "POWER", ket: "Catu daya 5V DC" },
  { no: 3, id: "GPIO2", nama: "Pin 3: GPIO 2 (SDA)", kat: "I2C", ket: "I2C1 Data (SDA)" },
  { no: 4, id: "5V_2", nama: "Pin 4: 5V Power", kat: "POWER", ket: "Catu daya 5V DC" },
  { no: 5, id: "GPIO3", nama: "Pin 5: GPIO 3 (SCL)", kat: "I2C", ket: "I2C1 Clock (SCL)" },
  { no: 6, id: "GND_1", nama: "Pin 6: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 7, id: "GPIO4", nama: "Pin 7: GPIO 4 (GPCLK0)", kat: "GPIO", ket: "GPIO Digital / One-Wire" },
  { no: 8, id: "GPIO14", nama: "Pin 8: GPIO 14 (TXD)", kat: "UART", ket: "UART0 TXD Serial" },
  { no: 9, id: "GND_2", nama: "Pin 9: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 10, id: "GPIO15", nama: "Pin 10: GPIO 15 (RXD)", kat: "UART", ket: "UART0 RXD Serial" },
  { no: 11, id: "GPIO17", nama: "Pin 11: GPIO 17", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 12, id: "GPIO18", nama: "Pin 12: GPIO 18 (PCM_CLK)", kat: "PWM", ket: "Hardware PWM0 / PCM_CLK" },
  { no: 13, id: "GPIO27", nama: "Pin 13: GPIO 27", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 14, id: "GND_3", nama: "Pin 14: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 15, id: "GPIO22", nama: "Pin 15: GPIO 22", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 16, id: "GPIO23", nama: "Pin 16: GPIO 23", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 17, id: "3V3_2", nama: "Pin 17: 3V3 Power", kat: "POWER", ket: "Catu daya 3.3V DC" },
  { no: 18, id: "GPIO24", nama: "Pin 18: GPIO 24", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 19, id: "GPIO10", nama: "Pin 19: GPIO 10 (MOSI)", kat: "SPI", ket: "SPI0 MOSI" },
  { no: 20, id: "GND_4", nama: "Pin 20: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 21, id: "GPIO9", nama: "Pin 21: GPIO 9 (MISO)", kat: "SPI", ket: "SPI0 MISO" },
  { no: 22, id: "GPIO25", nama: "Pin 22: GPIO 25", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 23, id: "GPIO11", nama: "Pin 23: GPIO 11 (SCLK)", kat: "SPI", ket: "SPI0 SCLK (Clock TFT/SPI)" },
  { no: 24, id: "GPIO8", nama: "Pin 24: GPIO 8 (CE0)", kat: "SPI", ket: "SPI0 Chip Enable 0" },
  { no: 25, id: "GND_5", nama: "Pin 25: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 26, id: "GPIO7", nama: "Pin 26: GPIO 7 (CE1)", kat: "SPI", ket: "SPI0 Chip Enable 1" },
  { no: 27, id: "GPIO0", nama: "Pin 27: GPIO 0 (ID_SD)", kat: "I2C", ket: "HAT EEPROM I2C Data" },
  { no: 28, id: "GPIO1", nama: "Pin 28: GPIO 1 (ID_SC)", kat: "I2C", ket: "HAT EEPROM I2C Clock" },
  { no: 29, id: "GPIO5", nama: "Pin 29: GPIO 5", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 30, id: "GND_6", nama: "Pin 30: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 31, id: "GPIO6", nama: "Pin 31: GPIO 6", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 32, id: "GPIO12", nama: "Pin 32: GPIO 12 (PWM0)", kat: "PWM", ket: "Hardware PWM0" },
  { no: 33, id: "GPIO13", nama: "Pin 33: GPIO 13 (PWM1)", kat: "PWM", ket: "Hardware PWM1" },
  { no: 34, id: "GND_7", nama: "Pin 34: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 35, id: "GPIO19", nama: "Pin 35: GPIO 19 (PCM_FS)", kat: "SPI", ket: "SPI1 MISO / PCM_FS" },
  { no: 36, id: "GPIO16", nama: "Pin 36: GPIO 16", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 37, id: "GPIO26", nama: "Pin 37: GPIO 26", kat: "GPIO", ket: "GPIO Digital I/O" },
  { no: 38, id: "GPIO20", nama: "Pin 38: GPIO 20 (PCM_DIN)", kat: "SPI", ket: "SPI1 MOSI / PCM_DIN" },
  { no: 39, id: "GND_8", nama: "Pin 39: Ground", kat: "GND", ket: "Ground 0V" },
  { no: 40, id: "GPIO21", nama: "Pin 40: GPIO 21 (PCM_DOUT)", kat: "SPI", ket: "SPI1 SCLK / PCM_DOUT" },
];

// ============================================================================
// 1. PINOUT FISIK PERANGKAT RASPI (RASPI 40-PIN, CSI CAM, USB CAM, LCD 3.5/5/7")
// ============================================================================
export function ambilLayoutRaspiVision(tipe: string): {
  lebar: number;
  tinggi: number;
  fungsiUtama: string;
  pins: TitikPinFisik[];
} | null {
  if (tipe === "raspberry_pi_sbc") {
    const pin40: TitikPinFisik[] = RASPI_40_GPIO_SPEC.map((spec) => {
      const baris = Math.floor((spec.no - 1) / 2);
      const kolomGanjil = spec.no % 2 === 1;
      return {
        idPin: spec.id,
        nomorPin: spec.no,
        nama: spec.nama,
        x: kolomGanjil ? 196 : 214,
        y: 26 + baris * 12,
        sisi: "kanan",
        kategori: spec.kat,
        keterangan: spec.ket,
      };
    });

    const portPeriferal: TitikPinFisik[] = [
      {
        idPin: "HDMI0",
        nomorPin: 41,
        nama: "Port Micro-HDMI 0 (Display)",
        x: 10,
        y: 102,
        sisi: "kiri",
        kategori: "GPIO",
        keterangan: "Output video HDMI ke Layar LCD TFT Touchscreen",
      },
      {
        idPin: "CSI0",
        nomorPin: 42,
        nama: "Port MIPI CAM/DISP 0 (CSI Camera)",
        x: 10,
        y: 184,
        sisi: "kiri",
        kategori: "GPIO",
        keterangan: "Konektor kabel pita CSI untuk Raspberry Pi Camera Module 3",
      },
      {
        idPin: "USB3",
        nomorPin: 43,
        nama: "Port USB 3.0 (Webcam / Periferal)",
        x: 114,
        y: 304,
        sisi: "bawah",
        kategori: "UART",
        keterangan: "Port USB 3.0 untuk USB Webcam HD",
      },
    ];

    return {
      lebar: 226,
      tinggi: 314,
      fungsiUtama:
        "Raspberry Pi 5 SBC (40-Pin GPIO Aktif) — Menjalankan Python 3, OpenCV HSV, Picamera2, SQLite3 & Flask",
      pins: [...pin40, ...portPeriferal],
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

  if (tipe === "lcd_tft_touch_50") {
    return {
      lebar: 246,
      tinggi: 162,
      fungsiUtama:
        "Layar LCD Touchscreen 5.0\" (800×480) — Tampilan skor Rule-Based Scoring & parameter daun lebih lega",
      pins: [
        {
          idPin: "HDMI_IN",
          nomorPin: 1,
          nama: "Input Display HDMI (5.0\")",
          x: 74,
          y: 154,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Hubungkan ke HDMI0 pada Raspberry Pi",
        },
        {
          idPin: "TOUCH_SPI",
          nomorPin: 2,
          nama: "Touchscreen USB / SPI",
          x: 172,
          y: 154,
          sisi: "bawah",
          kategori: "SPI",
          keterangan: "Hubungkan ke GPIO11 / USB pada Raspberry Pi",
        },
      ],
    };
  }

  if (tipe === "lcd_tft_touch_70") {
    return {
      lebar: 316,
      tinggi: 204,
      fungsiUtama:
        "Layar LCD HDMI Touchscreen 7.0\" (1024×600) — Monitor besar untuk Kiosk QC Bibit Sawit & Dashboard",
      pins: [
        {
          idPin: "HDMI_IN",
          nomorPin: 1,
          nama: "Input Display HDMI (7.0\")",
          x: 96,
          y: 196,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Hubungkan ke HDMI0 pada Raspberry Pi",
        },
        {
          idPin: "TOUCH_SPI",
          nomorPin: 2,
          nama: "Touchscreen USB / SPI",
          x: 220,
          y: 196,
          sisi: "bawah",
          kategori: "SPI",
          keterangan: "Hubungkan ke GPIO11 / USB pada Raspberry Pi",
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
          nama: "Touchscreen SPI / GPIO11",
          x: 126,
          y: 116,
          sisi: "bawah",
          kategori: "SPI",
          keterangan: "Hubungkan ke GPIO11 (SCLK) pada Raspberry Pi",
        },
      ],
    };
  }

  return null;
}

// ============================================================================
// 2. SLIDER INSPECTOR KANAN UNTUK PERANGKAT RASPI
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
      labelParameter: "RASPBERRY PI 5 SBC (40-PIN GPIO + PYTHON 3)",
      min: 0,
      max: 1,
      step: 1,
      satuan: "",
      defaultVal: 1,
      catatanFisik:
        "Seluruh 40 pin GPIO (Pin 1–40), HDMI0, CSI0, & USB3 aktif untuk simulasi RPi.GPIO, OpenCV HSV, & Machine Learning.",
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
  if (
    tipe === "lcd_tft_touch_35" ||
    tipe === "lcd_tft_touch_50" ||
    tipe === "lcd_tft_touch_70"
  ) {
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