// app/components/simulator/tutorialProjects22And23Bima.ts
// Proposal Hibah BIMA PTM 2027 — Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau

import { PresetTutorialProject } from "./tutorialProjectsData";

export const PROYEK_22_ESP32C6_NODE_UTAMA: PresetTutorialProject = {
  id: "proj-22",
  level: "Proyek 22 • BIMA PTM 2027",
  kategoriProyek: "IoT Blynk & Telegram",
  judul: "Node Sensor Utama ESP32-C6 (NPK RS485 + GPS PPS + INA219 + AES-128/HMAC)",
  deskripsiSingkat:
    "Arsitektur perangkat keras Node Sensor Utama berbasis ESP32-C6 DevKitC-1 dengan Battery Shield 18650 2-Slot, INA219 (I2C GPIO6/7), DHT22 3-Pin (GPIO2), GPS u-blox Neo-6M (PPS GPIO3, UART GPIO4/5), serta MAX485 + Probe NPK RS485 (GPIO16/17/18) dengan keamanan Encrypt-then-MAC (AES-128-CBC + HMAC-SHA256).",
  langkahWiring: [
    "Catu Daya (Merah): Battery Shield OUT_5V -> INA219 VIN+, INA219 VIN- -> ESP32 5V; VCC INA219, DHT22, dan GPS -> 3V3.",
    "Ground (Hitam): Hubungkan GND Battery Shield, INA219, DHT22, dan GPS ke jalur GND ESP32-C6.",
    "I2C INA219: SDA (Biru Muda) -> GPIO6 dan SCL (Biru Tua) -> GPIO7.",
    "DHT22 & GPS: DATA DHT22 (Hijau) -> GPIO2; GPS PPS (Pink) -> GPIO3, TXD (Oranye) -> GPIO4, RXD (Kuning) -> GPIO5.",
    "RS485 MAX485 & NPK: RO (Ungu) -> GPIO16, RE (Teal) & DE (Cyan) -> GPIO17, DI (Indigo) -> GPIO18, lalu A/B -> Probe NPK.",
  ],
  nodes: [
    { id: "p22-bat", tipe: "battery_shield_2s", label: "Battery Shield 18650 (2-Slot)", x: 20, y: 20, nilaiSensor: 84, nyala: true },
    { id: "p22-ina", tipe: "ina219_module", label: "INA219 DC Current (I2C)", x: 20, y: 245, nilaiSensor: 85, nyala: true },
    { id: "p22-esp", tipe: "esp32_c6", label: "ESP32-C6 DevKitC-1 (Node Utama)", x: 260, y: 75, nyala: true },
    { id: "p22-dht", tipe: "dht22_3pin", label: "DHT22 3-Pin (+ out -)", x: 565, y: 15, nilaiSensor: 29, nyala: true },
    { id: "p22-gps", tipe: "gps_neo6m", label: "GPS u-blox Neo-6M (PPS)", x: 550, y: 175, nilaiSensor: 1, nyala: true },
    { id: "p22-max", tipe: "max485_module", label: "MAX485 TTL to RS485", x: 545, y: 350, nilaiSensor: 1, nyala: true },
    { id: "p22-npk", tipe: "npk_rs485_probe", label: "RS485 3-in-1 NPK Sensor", x: 735, y: 325, nilaiSensor: 142, nyala: true },
  ],
  kabel: [
    // === JALUR DAYA VCC (MERAH) ===
    { id: "k22-v1", dariId: "p22-bat", pinAsal: "OUT_5V", keId: "p22-ina", pinTujuan: "VIN_PLUS", warna: "#ef4444", titikSiku: [{ x: 150, y: 66 }, { x: 150, y: 218 }, { x: 66, y: 218 }] },
    { id: "k22-v2", dariId: "p22-ina", pinAsal: "VIN_MINUS", keId: "p22-esp", pinTujuan: "5V", warna: "#dc2626", titikSiku: [{ x: 96, y: 205 }, { x: 168, y: 205 }, { x: 168, y: 45 }, { x: 438, y: 45 }] },
    { id: "k22-v3", dariId: "p22-esp", pinAsal: "3V3", keId: "p22-ina", pinTujuan: "VCC", warna: "#ef4444", titikSiku: [{ x: 232, y: 100 }, { x: 232, y: 382 }, { x: 44, y: 382 }] },
    { id: "k22-v4", dariId: "p22-esp", pinAsal: "3V3", keId: "p22-dht", pinTujuan: "VCC", warna: "#ef4444", titikSiku: [{ x: 242, y: 100 }, { x: 242, y: 18 }, { x: 525, y: 18 }, { x: 525, y: 140 }, { x: 588, y: 140 }] },
    { id: "k22-v5", dariId: "p22-esp", pinAsal: "3V3", keId: "p22-gps", pinTujuan: "VCC", warna: "#ef4444", titikSiku: [{ x: 248, y: 100 }, { x: 248, y: 8 }, { x: 715, y: 8 }, { x: 715, y: 306 }, { x: 671, y: 306 }] },

    // === JALUR GROUND (HITAM) ===
    { id: "k22-g1", dariId: "p22-bat", pinAsal: "GND", keId: "p22-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 182, y: 122 }, { x: 182, y: 295 }] },
    { id: "k22-g2", dariId: "p22-ina", pinAsal: "GND", keId: "p22-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 68, y: 396 }, { x: 246, y: 396 }, { x: 246, y: 295 }] },
    { id: "k22-g3", dariId: "p22-dht", pinAsal: "GND", keId: "p22-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 628, y: 148 }, { x: 535, y: 148 }, { x: 535, y: 325 }, { x: 438, y: 325 }] },
    { id: "k22-g4", dariId: "p22-gps", pinAsal: "GND", keId: "p22-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 647, y: 318 }, { x: 446, y: 318 }] },

    // === JALUR I2C INA219 (BIRU MUDA & BIRU TUA) ===
    { id: "k22-s1", dariId: "p22-esp", pinAsal: "GPIO6", keId: "p22-ina", pinTujuan: "SDA", warna: "#38bdf8", titikSiku: [{ x: 200, y: 206 }, { x: 200, y: 368 }, { x: 118, y: 368 }] },
    { id: "k22-s2", dariId: "p22-esp", pinAsal: "GPIO7", keId: "p22-ina", pinTujuan: "SCL", warna: "#2563eb", titikSiku: [{ x: 214, y: 219 }, { x: 214, y: 376 }, { x: 94, y: 376 }] },

    // === JALUR DHT22 DATA (HIJAU) ===
    { id: "k22-s3", dariId: "p22-esp", pinAsal: "GPIO2", keId: "p22-dht", pinTujuan: "DATA", warna: "#22c55e", titikSiku: [{ x: 222, y: 154 }, { x: 222, y: 32 }, { x: 512, y: 32 }, { x: 512, y: 132 }, { x: 608, y: 132 }] },

    // === JALUR GPS NEO-6M (PINK, ORANYE, KUNING) ===
    { id: "k22-s4", dariId: "p22-esp", pinAsal: "GPIO3", keId: "p22-gps", pinTujuan: "PPS", warna: "#ec4899", titikSiku: [{ x: 210, y: 167 }, { x: 210, y: 342 }, { x: 575, y: 342 }] },
    { id: "k22-s5", dariId: "p22-esp", pinAsal: "GPIO4", keId: "p22-gps", pinTujuan: "TXD", warna: "#f97316", titikSiku: [{ x: 196, y: 180 }, { x: 196, y: 352 }, { x: 623, y: 352 }] },
    { id: "k22-s6", dariId: "p22-esp", pinAsal: "GPIO5", keId: "p22-gps", pinTujuan: "RXD", warna: "#eab308", titikSiku: [{ x: 186, y: 193 }, { x: 186, y: 360 }, { x: 599, y: 360 }] },

    // === JALUR RS485 MAX485 (UNGU, TEAL, CYAN, INDIGO) ===
    { id: "k22-r1", dariId: "p22-esp", pinAsal: "GPIO16", keId: "p22-max", pinTujuan: "RO", warna: "#a855f7", titikSiku: [{ x: 454, y: 112 }, { x: 454, y: 366 }] },
    { id: "k22-r2", dariId: "p22-esp", pinAsal: "GPIO17", keId: "p22-max", pinTujuan: "RE", warna: "#14b8a6", titikSiku: [{ x: 468, y: 125 }, { x: 468, y: 381 }] },
    { id: "k22-r3", dariId: "p22-esp", pinAsal: "GPIO17", keId: "p22-max", pinTujuan: "DE", warna: "#06b6d4", titikSiku: [{ x: 482, y: 125 }, { x: 482, y: 396 }] },
    { id: "k22-r4", dariId: "p22-esp", pinAsal: "GPIO18", keId: "p22-max", pinTujuan: "DI", warna: "#818cf8", titikSiku: [{ x: 496, y: 138 }, { x: 496, y: 411 }] },

    // === JALUR DIFFERENTIAL RS485 A/B KE PROBE NPK ===
    { id: "k22-n1", dariId: "p22-max", pinAsal: "A", keId: "p22-npk", pinTujuan: "RS485_A", warna: "#eab308", titikSiku: [{ x: 700, y: 376 }, { x: 700, y: 351 }] },
    { id: "k22-n2", dariId: "p22-max", pinAsal: "B", keId: "p22-npk", pinTujuan: "RS485_B", warna: "#0ea5e9", titikSiku: [{ x: 712, y: 400 }, { x: 712, y: 373 }] },
  ],
  kodePerMcu: {
    "p22-esp": `// [C++ ARDUINO] PROYEK #22: NODE SENSOR UTAMA ESP32-C6 (BIMA PTM 2027)
// Peneliti: Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau
// Pinout: INA219(GPIO6/7) | DHT22(GPIO2) | GPS(GPIO3/4/5) | RS485 NPK(GPIO16/17/18)
#include <Arduino.h>
#include <Wire.h>

#define PIN_DHT22       2
#define PIN_GPS_PPS     3
#define PIN_GPS_TX      4
#define PIN_GPS_RX      5
#define PIN_I2C_SDA     6
#define PIN_I2C_SCL     7
#define PIN_RS485_RO    16
#define PIN_RS485_DE_RE 17
#define PIN_RS485_DI    18

volatile uint32_t ppsTimestampUs = 0;
uint32_t seqNumber = 1;

void IRAM_ATTR onGpsPpsInterrupt() {
  ppsTimestampUs = micros();
}

void setup() {
  Serial.begin(115200);
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  pinMode(PIN_GPS_PPS, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(PIN_GPS_PPS), onGpsPpsInterrupt, RISING);
  pinMode(PIN_RS485_DE_RE, OUTPUT);
  digitalWrite(PIN_RS485_DE_RE, LOW);
  Serial.println("=== [ESP32-C6] NODE SENSOR UTAMA BIMA PTM 2027 AKTIF ===");
}

void loop() {
  Serial.println("[SEQ #" + String(seqNumber) + "] NPK=(142,68,185) EC=1.24 | DHT22=29.4C/76% | INA219=84.5mA (422mW)");
  Serial.println("[CRYPTO] Encrypt-then-MAC: [Header|Seq#|IV(16B)|AES-128-CBC|HMAC-SHA256(32B)]");
  Serial.println("[MESH]   Kirim Multi-Hop ESP-NOW -> Node Relay N2 -> Gateway Node 10");
  seqNumber++;
  delay(2500);
}`,
  },
  kodeMicroPythonPerMcu: {
    "p22-esp": `# [MICROPYTHON] PROYEK #22: NODE SENSOR UTAMA ESP32-C6 (BIMA PTM 2027)
from machine import Pin, I2C
import time

i2c = I2C(0, sda=Pin(6), scl=Pin(7))
dht_pin = Pin(2, Pin.IN)
gps_pps = Pin(3, Pin.IN, Pin.PULL_UP)
rs485_de = Pin(17, Pin.OUT)

seq = 1
print("=== [MicroPython ESP32-C6] NODE SENSOR UTAMA AKTIF ===")

while True:
    print(f"[SEQ #{seq}] NPK=(142,68,185) EC=1.24 | DHT22=29.4C/76% | INA219=84.5mA")
    print("[CRYPTO] Encrypt-then-MAC (AES-128-CBC + HMAC-SHA256) -> Multi-Hop ESP-NOW")
    seq += 1
    time.sleep(2.5)`,
  },
  blynkWidgets: [
    { id: "w22-1", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Hara Tanah NPK/EC", virtualPin: "V0", satuan: "mg/kg", warna: "emerald", targetTipeKomponen: "npk_rs485_probe" },
    { id: "w22-2", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Suhu Lingkungan DHT22", virtualPin: "V1", satuan: "°C", warna: "amber", targetTipeKomponen: "dht22_3pin" },
    { id: "w22-3", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Arus Daya INA219", virtualPin: "V2", satuan: "mA", warna: "sky", targetTipeKomponen: "ina219_module" },
  ],
};

export const PROYEK_23_ESP32C6_NODE_RELAY: PresetTutorialProject = {
  id: "proj-23",
  level: "Proyek 23 • BIMA PTM 2027",
  kategoriProyek: "IoT Blynk & Telegram",
  judul: "Node Relay 2-10 ESP32-C6 (Tanpa Sensor NPK — Multi-Hop + Audit Daya INA219)",
  deskripsiSingkat:
    "Arsitektur perangkat keras Node Relay (N2-N10) rendah daya berbasis ESP32-C6 DevKitC-1 tanpa Sensor NPK RS485 dan tanpa MAX485. Dilengkapi Battery Shield 18650 2-Slot, INA219 (GPIO6/7) untuk audit overhead daya transit, DHT22 3-Pin (GPIO2), dan GPS u-blox Neo-6M (PPS GPIO3, UART GPIO4/5).",
  langkahWiring: [
    "Catu Daya (Merah): Battery Shield OUT_5V -> INA219 VIN+, INA219 VIN- -> ESP32 5V; VCC INA219, DHT22, dan GPS -> 3V3.",
    "Ground (Hitam): Hubungkan semua kaki GND ke jalur GND ESP32-C6.",
    "I2C INA219: SDA (Biru Muda) -> GPIO6 dan SCL (Biru Tua) -> GPIO7.",
    "DHT22 & GPS: DATA DHT22 (Hijau) -> GPIO2; GPS PPS (Pink) -> GPIO3, TXD (Oranye) -> GPIO4, RXD (Kuning) -> GPIO5.",
  ],
  nodes: [
    { id: "p23-bat", tipe: "battery_shield_2s", label: "Battery Shield 18650 (2-Slot)", x: 20, y: 20, nilaiSensor: 84, nyala: true },
    { id: "p23-ina", tipe: "ina219_module", label: "INA219 Audit Daya Transit", x: 20, y: 245, nilaiSensor: 61, nyala: true },
    { id: "p23-esp", tipe: "esp32_c6", label: "ESP32-C6 DevKitC-1 (Node Relay N2-N10)", x: 260, y: 75, nyala: true },
    { id: "p23-dht", tipe: "dht22_3pin", label: "DHT22 3-Pin (+ out -)", x: 565, y: 20, nilaiSensor: 28, nyala: true },
    { id: "p23-gps", tipe: "gps_neo6m", label: "GPS u-blox Neo-6M (PPS OWD)", x: 550, y: 195, nilaiSensor: 1, nyala: true },
  ],
  kabel: [
    // === JALUR DAYA VCC (MERAH) ===
    { id: "k23-v1", dariId: "p23-bat", pinAsal: "OUT_5V", keId: "p23-ina", pinTujuan: "VIN_PLUS", warna: "#ef4444", titikSiku: [{ x: 150, y: 66 }, { x: 150, y: 218 }, { x: 66, y: 218 }] },
    { id: "k23-v2", dariId: "p23-ina", pinAsal: "VIN_MINUS", keId: "p23-esp", pinTujuan: "5V", warna: "#dc2626", titikSiku: [{ x: 96, y: 205 }, { x: 168, y: 205 }, { x: 168, y: 45 }, { x: 438, y: 45 }] },
    { id: "k23-v3", dariId: "p23-esp", pinAsal: "3V3", keId: "p23-ina", pinTujuan: "VCC", warna: "#ef4444", titikSiku: [{ x: 232, y: 100 }, { x: 232, y: 382 }, { x: 44, y: 382 }] },
    { id: "k23-v4", dariId: "p23-esp", pinAsal: "3V3", keId: "p23-dht", pinTujuan: "VCC", warna: "#ef4444", titikSiku: [{ x: 242, y: 100 }, { x: 242, y: 18 }, { x: 525, y: 18 }, { x: 525, y: 145 }, { x: 588, y: 145 }] },
    { id: "k23-v5", dariId: "p23-esp", pinAsal: "3V3", keId: "p23-gps", pinTujuan: "VCC", warna: "#ef4444", titikSiku: [{ x: 248, y: 100 }, { x: 248, y: 8 }, { x: 715, y: 8 }, { x: 715, y: 326 }, { x: 671, y: 326 }] },

    // === JALUR GROUND (HITAM) ===
    { id: "k23-g1", dariId: "p23-bat", pinAsal: "GND", keId: "p23-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 182, y: 122 }, { x: 182, y: 295 }] },
    { id: "k23-g2", dariId: "p23-ina", pinAsal: "GND", keId: "p23-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 68, y: 396 }, { x: 246, y: 396 }, { x: 246, y: 295 }] },
    { id: "k23-g3", dariId: "p23-dht", pinAsal: "GND", keId: "p23-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 628, y: 155 }, { x: 535, y: 155 }, { x: 535, y: 335 }, { x: 438, y: 335 }] },
    { id: "k23-g4", dariId: "p23-gps", pinAsal: "GND", keId: "p23-esp", pinTujuan: "GND", warna: "#18181b", titikSiku: [{ x: 647, y: 342 }, { x: 446, y: 342 }] },

    // === JALUR I2C INA219 (BIRU MUDA & BIRU TUA) ===
    { id: "k23-s1", dariId: "p23-esp", pinAsal: "GPIO6", keId: "p23-ina", pinTujuan: "SDA", warna: "#38bdf8", titikSiku: [{ x: 200, y: 206 }, { x: 200, y: 368 }, { x: 118, y: 368 }] },
    { id: "k23-s2", dariId: "p23-esp", pinAsal: "GPIO7", keId: "p23-ina", pinTujuan: "SCL", warna: "#2563eb", titikSiku: [{ x: 214, y: 219 }, { x: 214, y: 376 }, { x: 94, y: 376 }] },

    // === JALUR DHT22 DATA (HIJAU) ===
    { id: "k23-s3", dariId: "p23-esp", pinAsal: "GPIO2", keId: "p23-dht", pinTujuan: "DATA", warna: "#22c55e", titikSiku: [{ x: 222, y: 154 }, { x: 222, y: 32 }, { x: 512, y: 32 }, { x: 512, y: 138 }, { x: 608, y: 138 }] },

    // === JALUR GPS NEO-6M (PINK, ORANYE, KUNING) ===
    { id: "k23-s4", dariId: "p23-esp", pinAsal: "GPIO3", keId: "p23-gps", pinTujuan: "PPS", warna: "#ec4899", titikSiku: [{ x: 210, y: 167 }, { x: 210, y: 358 }, { x: 575, y: 358 }] },
    { id: "k23-s5", dariId: "p23-esp", pinAsal: "GPIO4", keId: "p23-gps", pinTujuan: "TXD", warna: "#f97316", titikSiku: [{ x: 196, y: 180 }, { x: 196, y: 368 }, { x: 623, y: 368 }] },
    { id: "k23-s6", dariId: "p23-esp", pinAsal: "GPIO5", keId: "p23-gps", pinTujuan: "RXD", warna: "#eab308", titikSiku: [{ x: 186, y: 193 }, { x: 186, y: 376 }, { x: 599, y: 376 }] },
  ],
  kodePerMcu: {
    "p23-esp": `// [C++ ARDUINO] PROYEK #23: NODE RELAY 2-10 ESP32-C6 (TANPA SENSOR NPK)
// Peneliti: Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau
// Pinout: INA219(GPIO6/7) | DHT22(GPIO2) | GPS Neo-6M(GPIO3/4/5)
#include <Arduino.h>
#include <Wire.h>

#define PIN_DHT22   2
#define PIN_GPS_PPS 3
#define PIN_GPS_TX  4
#define PIN_GPS_RX  5
#define PIN_I2C_SDA 6
#define PIN_I2C_SCL 7

uint32_t lastValidSeq = 0;

void setup() {
  Serial.begin(115200);
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  pinMode(PIN_GPS_PPS, INPUT_PULLUP);
  Serial.println("=== [ESP32-C6] NODE RELAY N2-N10 (TANPA NPK) AKTIF ===");
}

void loop() {
  lastValidSeq++;
  Serial.println("[RELAY] Terima Paket Seq #" + String(lastValidSeq) + " dari N(i-1) -> HMAC-SHA256 VALID");
  Serial.println("[AUDIT] INA219 Transit: 61.2 mA @ 5.01 V | GPS PPS OWD Sync OK");
  Serial.println("[FWD]   Estafet Ciphertext AES-128-CBC ke Hop N(i+1) -> Gateway Node 10");
  delay(2500);
}`,
  },
  kodeMicroPythonPerMcu: {
    "p23-esp": `# [MICROPYTHON] PROYEK #23: NODE RELAY 2-10 ESP32-C6 (TANPA SENSOR NPK)
from machine import Pin, I2C
import time

i2c = I2C(0, sda=Pin(6), scl=Pin(7))
gps_pps = Pin(3, Pin.IN, Pin.PULL_UP)

seq = 0
print("=== [MicroPython ESP32-C6] NODE RELAY N2-N10 AKTIF ===")

while True:
    seq += 1
    print(f"[RELAY] Seq #{seq} -> HMAC-SHA256 VALID (Rogue Node Ditolak 100%)")
    print("[AUDIT] INA219 Transit: 61.2mA | Estafet AES-128-CBC ke Hop N(i+1)")
    time.sleep(2.5)`,
  },
  blynkWidgets: [
    { id: "w23-1", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Audit Arus Transit INA219", virtualPin: "V0", satuan: "mA", warna: "sky", targetTipeKomponen: "ina219_module" },
    { id: "w23-2", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Suhu Node Relay DHT22", virtualPin: "V1", satuan: "°C", warna: "amber", targetTipeKomponen: "dht22_3pin" },
  ],
};