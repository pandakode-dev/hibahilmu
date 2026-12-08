// app/components/simulator/raspiVirtualFs.ts

export interface VirtualFsState {
  cwd: string;
  dirs: string[];
  files: Record<string, string>; // key = path penuh, misal "/home/pi/main_qc_sawit.py"
}

export function buatInitialVirtualFs(pythonDefaults: Record<string, string>): VirtualFsState {
  const files: Record<string, string> = {
    "/home/pi/README.txt":
      "Raspberry Pi 5 OS (Bookworm 64-bit)\nGunakan 'python3 main_qc_sawit.py' atau 'sudo raspi-config'.",
    "/home/pi/sawit_qc.db": "[SQLite3 Database Binary — Tabel: bibit, pemeriksaan]",
    "/home/pi/citra/B001_sample.jpg": "[Citra Daun Kelapa Sawit 640x480px]",
  };
  Object.entries(pythonDefaults).forEach(([nama, isi]) => {
    files[`/home/pi/${nama}`] = isi;
  });

  return {
    cwd: "/home/pi",
    dirs: ["/home/pi", "/home/pi/citra", "/home/pi/models"],
    files,
  };
}

export function resolvePathLinux(cwd: string, target: string): string {
  if (!target || target === "~") return "/home/pi";
  if (target === "..") {
    const parts = cwd.split("/").filter(Boolean);
    parts.pop();
    return "/" + parts.join("/") || "/";
  }
  if (target.startsWith("/")) return target.replace(/\/+$/, "") || "/";
  const base = cwd.endsWith("/") ? cwd.slice(0, -1) : cwd;
  return `${base}/${target}`.replace(/\/+$/, "");
}

export function eksekusiPerintahBash(
  cmdRaw: string,
  fs: VirtualFsState,
  info: {
    gpioAktif: string[];
    cpuTemp: number;
    cameraAktif: boolean;
  }
): {
  output: string[];
  fsBaru: VirtualFsState;
  aksiKhusus?:
    | { tipe: "CLEAR" }
    | { tipe: "RASPI_CONFIG" }
    | { tipe: "REBOOT" }
    | { tipe: "RUN_PYTHON"; namaFile: string; kode: string };
} {
  const cmd = cmdRaw.trim();
  const parts = cmd.split(/\s+/);
  const utama = parts[0]?.toLowerCase() || "";
  const arg1 = parts[1] || "";

  if (cmd === "clear") {
    return { output: [], fsBaru: fs, aksiKhusus: { tipe: "CLEAR" } };
  }
  if (cmd === "sudo raspi-config" || cmd === "raspi-config") {
    return {
      output: ["Membuka Raspberry Pi Software Configuration Tool (raspi-config)..."],
      fsBaru: fs,
      aksiKhusus: { tipe: "RASPI_CONFIG" },
    };
  }
  if (cmd === "sudo reboot" || cmd === "reboot") {
    return {
      output: ["System is rebooting NOW..."],
      fsBaru: fs,
      aksiKhusus: { tipe: "REBOOT" },
    };
  }
  if (utama === "help") {
    return {
      output: [
        "Perintah Linux tersedia:",
        "  ls, cd <dir>, pwd, mkdir <dir>, touch <file>, cat <file>, rm <file>",
        "  python3 <file.py>, sudo raspi-config, sudo reboot, pip install <pkg>",
        "  pinout, vcgencmd measure_temp, uname -a, clear",
      ],
      fsBaru: fs,
    };
  }
  if (utama === "pwd") {
    return { output: [fs.cwd], fsBaru: fs };
  }
  if (utama === "uname") {
    return {
      output: ["Linux raspberrypi 6.6.51+rpt-rpi-2712 #1 SMP PREEMPT Debian aarch64 GNU/Linux"],
      fsBaru: fs,
    };
  }
  if (cmd.startsWith("vcgencmd measure_temp")) {
    return { output: [`temp=${info.cpuTemp.toFixed(1)}'C`], fsBaru: fs };
  }
  if (utama === "pinout") {
    return {
      output: [
        `Raspberry Pi 40-Pin Header | Camera CSI: ${info.cameraAktif ? "ENABLED" : "DISABLED"}`,
        `GPIO HIGH aktif: ${info.gpioAktif.length ? info.gpioAktif.join(", ") : "Tidak ada"}`,
      ],
      fsBaru: fs,
    };
  }
  if (utama === "ls") {
    const prefix = fs.cwd.endsWith("/") ? fs.cwd : `${fs.cwd}/`;
    const subDirs = fs.dirs
      .filter((d) => d.startsWith(prefix) && !d.slice(prefix.length).includes("/"))
      .map((d) => d.slice(prefix.length) + "/");
    const subFiles = Object.keys(fs.files)
      .filter((f) => f.startsWith(prefix) && !f.slice(prefix.length).includes("/"))
      .map((f) => f.slice(prefix.length));
    const semua = [...subDirs, ...subFiles];
    return { output: [semua.length ? semua.join("   ") : "(direktori kosong)"], fsBaru: fs };
  }
  if (utama === "cd") {
    const target = resolvePathLinux(fs.cwd, arg1 || "~");
    if (fs.dirs.includes(target)) {
      return { output: [], fsBaru: { ...fs, cwd: target } };
    }
    return { output: [`bash: cd: ${arg1}: No such file or directory`], fsBaru: fs };
  }
  if (utama === "mkdir" && arg1) {
    const target = resolvePathLinux(fs.cwd, arg1);
    if (fs.dirs.includes(target)) {
      return { output: [`mkdir: cannot create directory '${arg1}': File exists`], fsBaru: fs };
    }
    return { output: [], fsBaru: { ...fs, dirs: [...fs.dirs, target] } };
  }
  if (utama === "touch" && arg1) {
    const target = resolvePathLinux(fs.cwd, arg1);
    return { output: [], fsBaru: { ...fs, files: { ...fs.files, [target]: fs.files[target] ?? "" } } };
  }
  if (utama === "cat" && arg1) {
    const target = resolvePathLinux(fs.cwd, arg1);
    if (target in fs.files) {
      return { output: fs.files[target].split("\n"), fsBaru: fs };
    }
    return { output: [`cat: ${arg1}: No such file or directory`], fsBaru: fs };
  }
  if (utama === "rm" && arg1) {
    const target = resolvePathLinux(fs.cwd, arg1);
    if (target in fs.files) {
      const baru = { ...fs.files };
      delete baru[target];
      return { output: [], fsBaru: { ...fs, files: baru } };
    }
    return { output: [`rm: cannot remove '${arg1}': No such file or directory`], fsBaru: fs };
  }
  if (cmd.startsWith("pip install ")) {
    const pkg = parts.slice(2).join(" ");
    return {
      output: [
        `Looking in indexes: https://pypi.org/simple, https://www.piwheels.org/simple`,
        `Collecting ${pkg}...`,
        `Successfully installed ${pkg}`,
      ],
      fsBaru: fs,
    };
  }
  if (cmd === "sudo apt update") {
    return {
      output: [
        "Hit:1 http://deb.debian.org/debian bookworm InRelease",
        "Hit:2 http://archive.raspberrypi.com/debian bookworm InRelease",
        "Reading package lists... Done (All packages are up to date.)",
      ],
      fsBaru: fs,
    };
  }
  if (utama === "python3" && arg1) {
    const target = resolvePathLinux(fs.cwd, arg1);
    if (target in fs.files) {
      return {
        output: [],
        fsBaru: fs,
        aksiKhusus: { tipe: "RUN_PYTHON", namaFile: arg1, kode: fs.files[target] },
      };
    }
    return {
      output: [`python3: can't open file '${arg1}': [Errno 2] No such file or directory`],
      fsBaru: fs,
    };
  }

  return {
    output: [`bash: ${utama}: command not found (ketik 'help' untuk daftar perintah)`],
    fsBaru: fs,
  };
}