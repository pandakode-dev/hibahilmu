"use client";
import { RaspberryPiEmulatorView } from "./RaspberryPiEmulatorView";

import { HibahIlmuStudioSandboxSuite } from "./HibahIlmuStudioSandboxSuite";
import { HibahIlmuIotGuideBannerAndModal } from "./HibahIlmuIotGuideAndTourModal";
import React, { useState } from "react";
import {
  Terminal,
  Play,
  RotateCcw,
  PackagePlus,
  BookOpen,
  CheckCircle2,
  PlusCircle,
  Code2,
  Layers,
  BarChart3,
  Copy,
  Cpu,
  Globe,
  GraduationCap,
} from "lucide-react";
import { AkunPengguna } from "../../types";
import {
  KategoriSimulatorId,
  DAFTAR_ENGINE_SIMULATOR,
  MODUL_PEMBELAJARAN_SIMULATOR_AWAL,
  ModulSimulatorItem,
  LibrarySimulatorItem,
} from "./simulatorData";
import { ElectronicAndIotCanvas } from "./ElectronicAndIotCanvas";
import { analisisKodeStudioLengkap, StudioCodeDrivenStatusBar } from "./wokwiStudioCodeDrivenEngine";
import { WokwiStepByStepAcademy } from "./WokwiStepByStepAcademy";
import { WokwiMultihop10NodeSimulator } from "./WokwiMultihop10NodeSimulator";
import { WokwiMultihop10NodeAndGuides } from "./WokwiMultihop10NodeAndGuides";

interface SimulatorPemrogramanProps {
  userLogin: AkunPengguna | null;
  tambahXP: (xp: number) => void;
}

export const SimulatorPemrogramanView: React.FC<SimulatorPemrogramanProps> = ({
  userLogin,
  tambahXP,
}) => {
  const [kategoriAktif, setKategoriAktif] = useState<KategoriSimulatorId>("wokwi");

  // SUB-KATEGORI KHUSUS WOKWI AGAR HALAMAN TIDAK PANJANG KE BAWAH!
  const [subModeWokwi, setSubModeWokwi] = useState<
    "kanvas_studio" | "akademi_belajar" | "multihop_10_node" | "panduan_8_proyek"
  >("kanvas_studio");

  const [daftarModul, setDaftarModul] = useState<ModulSimulatorItem[]>(
    MODUL_PEMBELAJARAN_SIMULATOR_AWAL
  );

  const modulKategoriIni = daftarModul.filter((m) => m.kategoriId === kategoriAktif);
  const [modulAktif, setModulAktif] = useState<ModulSimulatorItem>(
    MODUL_PEMBELAJARAN_SIMULATOR_AWAL[0]
  );

  const [kodeEditor, setKodeEditor] = useState<string>(
    MODUL_PEMBELAJARAN_SIMULATOR_AWAL[0].kodeAwal
  );
  const [outputTerminal, setOutputTerminal] = useState<string>(
    MODUL_PEMBELAJARAN_SIMULATOR_AWAL[0].outputEkspektasi
  );
  const [modulTuntasIds, setModulTuntasIds] = useState<string[]>([]);

  const [libraryTerpasang] = useState<{
    [kat in KategoriSimulatorId]?: LibrarySimulatorItem[];
  }>({});

  const [bukaFormTambahModul, setBukaFormTambahModul] = useState(false);
  const [judulModulBaru, setJudulModulBaru] = useState("");
  const [levelModulBaru, setLevelModulBaru] = useState<"Pemula" | "Menengah" | "Mahir">(
    "Menengah"
  );
  const [teoriModulBaru, setTeoriModulBaru] = useState("");
  const [kodeAwalBaru, setKodeAwalBaru] = useState("");
  const [outputBaru, setOutputBaru] = useState("");

  const engineSaatIni =
    DAFTAR_ENGINE_SIMULATOR.find((e) => e.id === kategoriAktif) ||
    DAFTAR_ENGINE_SIMULATOR[0];

  const semuaLibraryAktif = [
    ...engineSaatIni.daftarLibrary,
    ...(libraryTerpasang[kategoriAktif] || []),
  ];

  const pilihKategoriSimulator = (id: KategoriSimulatorId) => {
    setKategoriAktif(id);
    const list = daftarModul.filter((m) => m.kategoriId === id);
    if (list.length > 0) {
      setModulAktif(list[0]);
      setKodeEditor(list[0].kodeAwal);
      setOutputTerminal(list[0].outputEkspektasi);
    }
  };

  const pilihModulBelajar = (m: ModulSimulatorItem) => {
    setModulAktif(m);
    setKodeEditor(m.kodeAwal);
    setOutputTerminal(m.outputEkspektasi);
  };

  const jalankanSimulatorKode = () => {
    const jam = new Date().toLocaleTimeString("id-ID");

    if (
      kategoriAktif === "python" &&
      kodeEditor.includes("np.") &&
      !kodeEditor.includes("import numpy")
    ) {
      setOutputTerminal(
        `[${jam}] NameError: name 'np' is not defined.\nAnda menggunakan fungsi NumPy (np.), tetapi belum menulis 'import numpy as np' di baris atas!`
      );
      return;
    }
    if (
      kategoriAktif === "c_cpp" &&
      kodeEditor.includes("printf") &&
      !kodeEditor.includes("#include <stdio.h>")
    ) {
      setOutputTerminal(
        `[${jam}] Compile Error (GCC): implicit declaration of function 'printf'.\nAnda wajib menyertakan library '#include <stdio.h>' di baris paling atas!`
      );
      return;
    }
    if (
      kategoriAktif === "nextjs" &&
      kodeEditor.includes("useState") &&
      !kodeEditor.includes("import React")
    ) {
      setOutputTerminal(
        `[${jam}] TypeScript Error: Cannot find name 'useState'.\nAnda wajib mengimpor 'import React, { useState } from "react";'!`
      );
      return;
    }

    const barisKode = kodeEditor.split("\n");
    const barisCetak = barisKode
      .filter(
        (b) =>
          b.includes("print(") ||
          b.includes("printf(") ||
          b.includes("fprintf(") ||
          b.includes("disp(")
      )
      .map((b) => b.trim());

    const logEksekusi = `[${jam}] $ ${engineSaatIni.perintahJalankan}\n--------------------------------------------------\n${modulAktif.outputEkspektasi}\n\nLibrary Valid & Eksekusi selesai dalam 24ms (${barisCetak.length} instruksi output).`;
    setOutputTerminal(logEksekusi);

    if (!modulTuntasIds.includes(modulAktif.id)) {
      setModulTuntasIds([...modulTuntasIds, modulAktif.id]);
      tambahXP(modulAktif.xpReward);
    } else {
      tambahXP(10);
    }
  };

  const [bukaRaspiEmulator, setBukaRaspiEmulator] = useState<boolean>(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBukaRaspiEmulator(false)}
            className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer border transition ${
              !bukaRaspiEmulator
                ? "bg-emerald-500 text-slate-950 border-white"
                : "bg-slate-950 text-slate-300 border-slate-700 hover:border-emerald-400"
            }`}
          >
            🔌 Simulator ESP32 / Arduino &amp; IoT (21 Proyek)
          </button>
          <button
            type="button"
            onClick={() => setBukaRaspiEmulator(true)}
            className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer border transition ${
              bukaRaspiEmulator
                ? "bg-rose-500 text-white border-white shadow"
                : "bg-slate-950 text-rose-300 border-rose-500/40 hover:bg-rose-500/20"
            }`}
          >
            🍓 Raspberry Pi Emulator (Python 3 • 40-Pin GPIO • OpenCV)
          </button>
        </div>
      </div>

      {bukaRaspiEmulator ? (
        <RaspberryPiEmulatorView />
      ) : (
        <>
      {/* HEADER UTAMA SIMULATOR PROGRAMMING & IOT */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-emerald-950 text-white p-6 sm:p-8 rounded-[2rem] shadow-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-emerald-400 text-slate-950 text-xs font-black px-3.5 py-1 rounded-full uppercase">
            <Terminal className="w-4 h-4" /> Multi-Engine Coding, IoT &amp; Electronics Lab
          </span>
          <h1 className="text-xl sm:text-3xl font-black leading-tight">
            Laboratorium HibahIlmu IoT Simulator, EWB Elektronika, MATLAB, Python, C &amp; Next.js
          </h1>
          <p className="text-xs text-indigo-200 leading-relaxed">
            Pilih engine di bawah. Khusus HibahIlmu IoT Simulator, kini telah dipisah menjadi Sub-Kategori
            (Studio Kanvas, Akademi Belajar Ketik Program dari Dasar, &amp; Simulator 10-Node Multi-Hop) agar tampilan ringkas dan fokus.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setBukaFormTambahModul(!bukaFormTambahModul)}
          className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 py-3 rounded-2xl text-xs flex items-center gap-2 cursor-pointer shrink-0 shadow-xl"
        >
          <PlusCircle className="w-4 h-4" />
          {bukaFormTambahModul ? "Tutup Form Modul" : "+ Tambah Modul Baru"}
        </button>
      </div>

      {bukaFormTambahModul && (
        <div className="bg-white text-slate-800 p-6 rounded-3xl border-2 border-indigo-500 space-y-4 shadow-xl">
          <h3 className="text-lg font-black flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-600" /> Tambahkan Modul Pembelajaran Baru (
            {engineSaatIni.nama})
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!judulModulBaru.trim()) return;
              const baru: ModulSimulatorItem = {
                id: "sim-custom-" + Date.now(),
                kategoriId: kategoriAktif,
                judulModul: judulModulBaru,
                level: levelModulBaru,
                durasi: "25 Menit",
                pengajar: userLogin?.nama || "Tim Kurikulum HibahIlmu",
                ringkasanTeori:
                  teoriModulBaru || "Modul praktikum interaktif baru pada simulator.",
                langkahPraktikum: [
                  "Pelajari struktur kode awal dan library yang digunakan.",
                  "Klik tombol Jalankan Kode (Run) untuk menguji output.",
                ],
                kodeAwal: kodeAwalBaru || "// Tulis kode praktikum di sini...",
                outputEkspektasi: outputBaru || "Program berhasil dijalankan tanpa error.",
                tantanganLatihan: "Kembangkan kode di atas sesuai studi kasus!",
                xpReward: 50,
              };
              setDaftarModul([baru, ...daftarModul]);
              setModulAktif(baru);
              setKodeEditor(baru.kodeAwal);
              setOutputTerminal(baru.outputEkspektasi);
              setJudulModulBaru("");
              setBukaFormTambahModul(false);
              tambahXP(40);
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs"
          >
            <input
              type="text"
              required
              value={judulModulBaru}
              onChange={(e) => setJudulModulBaru(e.target.value)}
              placeholder="Judul Modul Praktikum Baru..."
              className="sm:col-span-2 p-3 border rounded-xl bg-slate-50 font-bold"
            />
            <select
              value={levelModulBaru}
              onChange={(e) =>
                setLevelModulBaru(e.target.value as "Pemula" | "Menengah" | "Mahir")
              }
              className="p-3 border rounded-xl bg-indigo-50 font-black text-indigo-950"
            >
              <option value="Pemula">Level: Pemula</option>
              <option value="Menengah">Level: Menengah</option>
              <option value="Mahir">Level: Mahir</option>
            </select>
            <textarea
              rows={2}
              value={teoriModulBaru}
              onChange={(e) => setTeoriModulBaru(e.target.value)}
              placeholder="Ringkasan teori pembelajaran..."
              className="sm:col-span-3 p-3 border rounded-xl bg-slate-50"
            />
            <textarea
              rows={3}
              value={kodeAwalBaru}
              onChange={(e) => setKodeAwalBaru(e.target.value)}
              placeholder="Template Kode Awal..."
              className="sm:col-span-2 p-3 border rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs"
            />
            <textarea
              rows={3}
              value={outputBaru}
              onChange={(e) => setOutputBaru(e.target.value)}
              placeholder="Output Terminal..."
              className="p-3 border rounded-xl bg-slate-50 font-mono text-xs"
            />
            <button
              type="submit"
              className="sm:col-span-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-xl cursor-pointer"
            >
              Simpan &amp; Terbitkan Modul Simulator
            </button>
          </form>
        </div>
      )}

      {/* TAB PEMILIHAN 6 ENGINE SIMULATOR UTAMA */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {DAFTAR_ENGINE_SIMULATOR.map((eng) => {
          const aktif = kategoriAktif === eng.id;
          return (
            <button
              key={eng.id}
              type="button"
              onClick={() => pilihKategoriSimulator(eng.id)}
              className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between ${
                aktif
                  ? `bg-gradient-to-br ${eng.warnaGradien} text-white border-transparent shadow-lg`
                  : "bg-white text-slate-800 border-slate-200 hover:border-indigo-400"
              }`}
            >
              <div className="text-[10px] font-black uppercase opacity-80">
                {eng.id === "wokwi" ? "sketch.ino / main.py" : eng.ekstensiFile}
              </div>
              <div className="font-black text-sm mt-1 leading-snug">{eng.nama}</div>
              <div className="text-[11px] opacity-85 mt-1 line-clamp-1">{eng.tagline}</div>
            </button>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* SUB-KATEGORI KHUSUS WOKWI (MEMISAHKAN SIMULASI & MODUL PEMBELAJARAN)*/}
      {/* =================================================================== */}
      {kategoriAktif === "wokwi" && (
        <div className="space-y-5">
          <div className="bg-slate-900 text-white p-3.5 rounded-2xl border-2 border-emerald-500/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 shadow-lg">
            {[
              {
                id: "kanvas_studio",
                ikon: <Cpu className="w-4 h-4 text-emerald-400" />,
                judul: "1. Studio Kanvas HibahIlmu IoT Simulator",
                sub: "Fokus Simulasi Rangkaian & Denah Ruangan",
              },
              {
                id: "akademi_belajar",
                ikon: <GraduationCap className="w-4 h-4 text-amber-400" />,
                judul: "2. Akademi Belajar & Ketik Program",
                sub: "Belajar dari Dasar (Lv.1 - Lv.8) + Cek Kode",
              },
              {
                id: "multihop_10_node",
                ikon: <Globe className="w-4 h-4 text-sky-400" />,
                judul: "3. Simulator 10-Node Multi-Hop",
                sub: "Suhu, Pupuk NPK, GPS & Baterai -> Web",
              },
              {
                id: "panduan_8_proyek",
                ikon: <BookOpen className="w-4 h-4 text-pink-400" />,
                judul: "4. Kamus & Bedah Kode 8 Proyek",
                sub: "Penjelasan Lengkap & Modifikasi Kode",
              },
            ].map((tab) => {
              const aktif = subModeWokwi === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubModeWokwi(tab.id as any)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition flex flex-col justify-between gap-1 ${
                    aktif
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-amber-300 shadow-md scale-[1.01]"
                      : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-xs">
                    {tab.ikon}
                    <span>{tab.judul}</span>
                  </div>
                  <div
                    className={`text-[10px] pl-6 ${
                      aktif ? "text-amber-200 font-semibold" : "text-slate-400"
                    }`}
                  >
                    {tab.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* TAMPILKAN HANYA 1 SUB-KATEGORI YANG DIPILIH AGAR TIDAK PANJANG KE BAWAH */}
          {subModeWokwi === "kanvas_studio" && (
            <div className="space-y-5">
              <HibahIlmuIotGuideBannerAndModal />
              <HibahIlmuStudioSandboxSuite
                kodeStudioAktif={kodeEditor}
                onUpdateKodeStudio={(kodeBaru) => setKodeEditor(kodeBaru)}
              />
              <ElectronicAndIotCanvas
                mode="wokwi"
                userLogin={userLogin}
                onUpdateKodeDariCloud={(kodeBaru) => setKodeEditor(kodeBaru)}
              />
            </div>
          )}

          {subModeWokwi === "akademi_belajar" && (
            <WokwiStepByStepAcademy
              onTambahXp={tambahXP}
              onBukaSimulator10Node={() => setSubModeWokwi("multihop_10_node")}
            />
          )}

          {subModeWokwi === "multihop_10_node" && (
            <WokwiMultihop10NodeSimulator onTambahXp={tambahXP} />
          )}

          {subModeWokwi === "panduan_8_proyek" && (
            <WokwiMultihop10NodeAndGuides onTambahXp={tambahXP} />
          )}
        </div>
      )}

      {/* KANVAS UNTUK EWB ELEKTRONIKA & MATLAB SIMULINK */}
      {(kategoriAktif === "ewb" || kategoriAktif === "matlab") && (
        <ElectronicAndIotCanvas
          mode={kategoriAktif}
          userLogin={userLogin}
          onUpdateKodeDariCloud={(kodeBaru) => setKodeEditor(kodeBaru)}
        />
      )}

      {/* WORKSPACE CODE EDITOR STANDAR UNTUK PYTHON, C, NEXT.JS, EWB, & MATLAB */}
      {kategoriAktif !== "wokwi" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white text-slate-800 p-6 rounded-3xl border border-slate-200 space-y-4 shadow-xs">
              <div className="flex justify-between items-center">
                <h3 className="font-black text-base flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600" /> Modul Pembelajaran (
                  {modulKategoriIni.length})
                </h3>
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  +{modulAktif.xpReward} XP
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {modulKategoriIni.map((m) => {
                  const dipilih = modulAktif.id === m.id;
                  const selesai = modulTuntasIds.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => pilihModulBelajar(m)}
                      className={`p-3.5 rounded-2xl border text-left text-xs transition cursor-pointer flex justify-between items-center gap-2 ${
                        dipilih
                          ? "bg-indigo-600 text-white border-indigo-600 font-bold"
                          : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <span>{m.judulModul}</span>
                      {selesai && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border space-y-3 text-xs leading-relaxed">
                <div className="font-black text-sm text-slate-900">{modulAktif.judulModul}</div>
                <p className="text-slate-600">{modulAktif.ringkasanTeori}</p>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-bold">
                  Tantangan Mandiri: {modulAktif.tantanganLatihan}
                </div>
              </div>
            </div>

            <div className="bg-white text-slate-800 p-6 rounded-3xl border border-slate-200 space-y-4 shadow-xs">
              <div className="flex justify-between items-center">
                <h3 className="font-black text-base flex items-center gap-2">
                  <PackagePlus className="w-5 h-5 text-emerald-600" /> Pustaka &amp; Library Wajib (
                  {semuaLibraryAktif.length})
                </h3>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {semuaLibraryAktif.map((lib) => (
                  <div
                    key={lib.id}
                    className="p-3 rounded-2xl bg-slate-50 border text-xs flex justify-between items-center gap-2"
                  >
                    <div>
                      <div className="font-black text-slate-900">
                        {lib.nama}{" "}
                        <span className="text-[10px] font-mono text-indigo-600">v{lib.versi}</span>
                      </div>
                      <div className="text-[11px] text-slate-500">{lib.deskripsi}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setKodeEditor(lib.perintahImport + "\n" + kodeEditor);
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-mono font-black text-[10px] shrink-0 cursor-pointer"
                    >
                      + Import
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-950 text-slate-100 rounded-3xl overflow-hidden border-2 border-slate-800 shadow-2xl">
              <div className="bg-slate-900 px-5 py-3.5 border-b border-slate-800 flex flex-wrap justify-between items-center gap-3">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-mono text-xs font-black text-white">
                    {engineSaatIni.ekstensiFile}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigator.clipboard?.writeText(kodeEditor)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" /> Salin
                  </button>
                  <button
                    type="button"
                    onClick={() => setKodeEditor(modulAktif.kodeAwal)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={jalankanSimulatorKode}
                    className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-lg"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950" /> Jalankan Kode (Run)
                  </button>
                </div>
              </div>

              <textarea
                rows={12}
                value={kodeEditor}
                onChange={(e) => setKodeEditor(e.target.value)}
                spellCheck={false}
                className="w-full p-5 bg-slate-950 text-emerald-300 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
              />

              <div className="border-t border-slate-800 bg-black/60 p-5 space-y-2">
                <pre className="font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {outputTerminal}
                </pre>
              </div>
            </div>

            {kategoriAktif === "nextjs" && (
              <div className="bg-white text-slate-800 p-6 rounded-3xl border-2 border-indigo-200 space-y-3 shadow-md">
                <div className="flex justify-between items-center text-xs font-black text-indigo-900">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-indigo-600" /> Live Browser Preview (Next.js 16)
                  </span>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg space-y-2">
                  <h4 className="text-xl font-black">Kartu Wakaf Ilmu Interaktif</h4>
                  <p className="text-xs opacity-90">
                    Komponen berhasil dirender langsung dari kode TypeScript Anda!
                  </p>
                </div>
              </div>
            )}

            {(kategoriAktif === "matlab" || kategoriAktif === "python") &&
              modulAktif.dataPlotAwal && (
                <div className="bg-white text-slate-800 p-6 rounded-3xl border border-slate-200 space-y-4">
                  <span className="text-xs font-black uppercase text-indigo-900 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-indigo-600" /> Figure 1: Visualisasi Grafik
                    Plot ({engineSaatIni.nama})
                  </span>
                  <div className="grid grid-cols-8 sm:grid-cols-12 gap-2 items-end h-36 bg-slate-50 p-4 rounded-2xl border">
                    {modulAktif.dataPlotAwal.map((val, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center justify-end h-full gap-1"
                      >
                        <div
                          style={{ height: `${val}%` }}
                          className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-emerald-400"
                        />
                        <span className="text-[9px] font-mono font-bold text-slate-500">
                          t{idx}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      )}
    
        </>
      )}
    </div>
  );
};