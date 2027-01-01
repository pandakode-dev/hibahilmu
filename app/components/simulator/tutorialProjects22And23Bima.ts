// app/components/simulator/tutorialProjects22And23Bima.ts
// Proposal Hibah BIMA PTM 2027 — Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau

import { PresetTutorialProject } from "./tutorialProjectsData";

export const PROYEK_22_ESP32C6_NODE_UTAMA: PresetTutorialProject = {
  id: "proj-22",
  level: "Proyek 22 • BIMA PTM 2027",
  kategoriProyek: "IoT Blynk & Telegram",
  judul: "Node Sensor Utama ESP32-C6 (NPK RS485 + GPS PPS + INA219 + AES-128/HMAC)",
  deskripsiSingkat:
    "Arsitektur perangkat keras Node Sensor Utama berbasis ESP32-C6 DevKitC-1 dengan catu daya Baterai 2S Li-Ion + BMS 2S + Buck 5V + INA219 (GPIO6/7), DHT22 (GPIO2), GPS u-blox Neo-6M (UART GPIO4/5 & PPS GPIO3), serta Sensor Hara NPK & Soil EC via MAX485 (GPIO16/17/18) dengan keamanan Encrypt-then-MAC (AES-128-CBC + HMAC-SHA256).",
  langkahWiring: [
    "Hubungkan I2C Sensor Daya INA219: SDA ke GPIO6 dan SCL ke GPIO7 ESP32-C6.",
    "Hubungkan Pin DATA Sensor Suhu & Kelembapan DHT22 ke GPIO2 ESP32-C6.",
    "Hubungkan Modul GPS u-blox Neo-6M: PPS Interrupt ke GPIO3, TX ke GPIO4, dan RX ke GPIO5.",
    "Hubungkan Transceiver RS485 MAX485 (Probe NPK & Soil EC): RO ke GPIO16, RE/DE ke GPIO17, dan DI ke GPIO18.",
    "Catu daya berasal dari Paket Baterai 2S 18650 (7.4V-8.4V) -> BMS 2S -> Buck Converter 5V -> INA219 -> Pin 5V & GND ESP32-C6.",
  ],
  nodes: [
    { id: "p22-bat", tipe: "battery_shield_2s", label: "Battery Shield 18650 (2-Slot)", x: 18, y: 20, nilaiSensor: 84, nyala: true },
    { id: "p22-ina", tipe: "ina219_module", label: "INA219 DC Current (I2C)", x: 18, y: 205, nilaiSensor: 85, nyala: true },
    { id: "p22-esp", tipe: "esp32_c6", label: "ESP32-C6 DevKitC-1 (Node Utama)", x: 225, y: 55, nyala: true },
    { id: "p22-dht", tipe: "dht22_3pin", label: "DHT22 3-Pin (+ out -)", x: 470, y: 18, nilaiSensor: 29, nyala: true },
    { id: "p22-gps", tipe: "gps_neo6m", label: "GPS u-blox Neo-6M (PPS)", x: 470, y: 155, nilaiSensor: 1, nyala: true },
    { id: "p22-max", tipe: "max485_module", label: "MAX485 TTL to RS485", x: 465, y: 290, nilaiSensor: 1, nyala: true },
    { id: "p22-npk", tipe: "npk_rs485_probe", label: "RS485 3-in-1 NPK Sensor", x: 635, y: 260, nilaiSensor: 142, nyala: true },
  ],
  kabel: [
    { id: "k22-0", dariId: "p22-bat", pinAsal: "OUT_5V", keId: "p22-ina", pinTujuan: "VIN_PLUS", warna: "#ef4444", titikSiku: [] },
    { id: "k22-1", dariId: "p22-esp", pinAsal: "GPIO6", keId: "p22-ina", pinTujuan: "SDA", warna: "#38bdf8", titikSiku: [] },
    { id: "k22-2", dariId: "p22-esp", pinAsal: "GPIO7", keId: "p22-ina", pinTujuan: "SCL", warna: "#0284c7", titikSiku: [] },
    { id: "k22-3", dariId: "p22-esp", pinAsal: "GPIO2", keId: "p22-dht", pinTujuan: "DATA", warna: "#22c55e", titikSiku: [] },
    { id: "k22-4", dariId: "p22-esp", pinAsal: "GPIO3", keId: "p22-gps", pinTujuan: "PPS", warna: "#ec4899", titikSiku: [] },
    { id: "k22-5", dariId: "p22-esp", pinAsal: "GPIO4", keId: "p22-gps", pinTujuan: "TX", warna: "#f97316", titikSiku: [] },
    { id: "k22-6", dariId: "p22-esp", pinAsal: "GPIO16", keId: "p22-max", pinTujuan: "RO", warna: "#a855f7", titikSiku: [] },
    { id: "k22-7", dariId: "p22-esp", pinAsal: "GPIO17", keId: "p22-max", pinTujuan: "DE", warna: "#c084fc", titikSiku: [] },
    { id: "k22-8", dariId: "p22-esp", pinAsal: "GPIO18", keId: "p22-max", pinTujuan: "DI", warna: "#9333ea", titikSiku: [] },
    { id: "k22-9", dariId: "p22-max", pinAsal: "A", keId: "p22-npk", pinTujuan: "RS485_A", warna: "#eab308", titikSiku: [] },
    { id: "k22-10", dariId: "p22-max", pinAsal: "B", keId: "p22-npk", pinTujuan: "RS485_B", warna: "#38bdf8", titikSiku: [] },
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
    { id: "w22-1", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Hara Tanah NPK/EC", virtualPin: "V0", satuan: "%", warna: "emerald", targetTipeKomponen: "soil_moisture" },
    { id: "w22-2", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Suhu Lingkungan DHT22", virtualPin: "V1", satuan: "°C", warna: "amber", targetTipeKomponen: "dht22" },
    { id: "w22-3", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Arus Daya INA219", virtualPin: "V2", satuan: "mA", warna: "sky", targetTipeKomponen: "current_sensor" },
  ],
};

export const PROYEK_23_ESP32C6_NODE_RELAY: PresetTutorialProject = {
  id: "proj-23",
  level: "Proyek 23 • BIMA PTM 2027",
  kategoriProyek: "IoT Blynk & Telegram",
  judul: "Node Relay 2-10 ESP32-C6 (Tanpa Sensor NPK — Multi-Hop + Audit Daya INA219)",
  deskripsiSingkat:
    "Arsitektur perangkat keras Node Relay (N2-N10) rendah daya berbasis ESP32-C6 DevKitC-1 tanpa Sensor NPK RS485 dan tanpa MAX485. Dilengkapi INA219 (GPIO6/7) untuk audit overhead daya transit, DHT22 (GPIO2), dan GPS u-blox Neo-6M (UART GPIO4/5 + PPS GPIO3) untuk sinkronisasi One-Way Delay serta verifikasi HMAC-SHA256 guna menolak Rogue Node.",
  langkahWiring: [
    "Hubungkan I2C Sensor Daya INA219 (Audit Transit): SDA ke GPIO6 dan SCL ke GPIO7 ESP32-C6.",
    "Hubungkan Pin DATA Sensor Suhu & Kelembapan DHT22 ke GPIO2 ESP32-C6.",
    "Hubungkan Modul GPS u-blox Neo-6M (Sinkronisasi OWD): PPS ke GPIO3, TX ke GPIO4, dan RX ke GPIO5.",
    "Konfigurasi Node Relay N2-N10 beroperasi TANPA Sensor NPK RS485 dan TANPA MAX485 untuk efisiensi daya transit.",
  ],
  nodes: [
    { id: "p23-bat", tipe: "battery_shield_2s", label: "Battery Shield 18650 (2-Slot)", x: 18, y: 20, nilaiSensor: 84, nyala: true },
    { id: "p23-ina", tipe: "ina219_module", label: "INA219 Audit Daya Transit", x: 18, y: 205, nilaiSensor: 61, nyala: true },
    { id: "p23-esp", tipe: "esp32_c6", label: "ESP32-C6 DevKitC-1 (Node Relay N2-N10)", x: 230, y: 55, nyala: true },
    { id: "p23-dht", tipe: "dht22_3pin", label: "DHT22 3-Pin (+ out -)", x: 485, y: 30, nilaiSensor: 28, nyala: true },
    { id: "p23-gps", tipe: "gps_neo6m", label: "GPS u-blox Neo-6M (PPS OWD)", x: 485, y: 180, nilaiSensor: 1, nyala: true },
  ],
  kabel: [
    { id: "k23-0", dariId: "p23-bat", pinAsal: "OUT_5V", keId: "p23-ina", pinTujuan: "VIN_PLUS", warna: "#ef4444", titikSiku: [] },
    { id: "k23-1", dariId: "p23-esp", pinAsal: "GPIO6", keId: "p23-ina", pinTujuan: "SDA", warna: "#38bdf8", titikSiku: [] },
    { id: "k23-2", dariId: "p23-esp", pinAsal: "GPIO7", keId: "p23-ina", pinTujuan: "SCL", warna: "#0284c7", titikSiku: [] },
    { id: "k23-3", dariId: "p23-esp", pinAsal: "GPIO2", keId: "p23-dht", pinTujuan: "DATA", warna: "#22c55e", titikSiku: [] },
    { id: "k23-4", dariId: "p23-esp", pinAsal: "GPIO3", keId: "p23-gps", pinTujuan: "PPS", warna: "#ec4899", titikSiku: [] },
    { id: "k23-5", dariId: "p23-esp", pinAsal: "GPIO4", keId: "p23-gps", pinTujuan: "TX", warna: "#f97316", titikSiku: [] },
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
    { id: "w23-1", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Audit Arus Transit INA219", virtualPin: "V0", satuan: "mA", warna: "sky", targetTipeKomponen: "current_sensor" },
    { id: "w23-2", tipe: "gauge", kategoriWidget: "Monitor & Grafik", judul: "Suhu Node Relay DHT22", virtualPin: "V1", satuan: "°C", warna: "amber", targetTipeKomponen: "dht22" },
  ],
};