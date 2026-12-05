"use client";

import React, { useEffect, useState } from "react";
import { toPng } from "html-to-image";
import { Camera, Check, Maximize, Minimize, Loader2 } from "lucide-react";

interface FullscreenAndScreenshotProps {
  fullscreenRef: React.RefObject<HTMLElement | null>;
  screenshotRef?: React.RefObject<HTMLElement | null>;
  screenshotSelector?: string;
  namaFilePrefix: string;
  labelArea: string;
  warnaLatarScreenshot?: string;
}

export const FullscreenAndScreenshotControls: React.FC<
  FullscreenAndScreenshotProps
> = ({
  fullscreenRef,
  screenshotRef,
  screenshotSelector,
  namaFilePrefix,
  labelArea,
  warnaLatarScreenshot = "#070d19",
}) => {
  const [sedangFullscreen, setSedangFullscreen] = useState<boolean>(false);
  const [sedangCapture, setSedangCapture] = useState<boolean>(false);
  const [berhasilCapture, setBerhasilCapture] = useState<boolean>(false);

  useEffect(() => {
    const onFsChange = () => {
      const elAktif = document.fullscreenElement;
      setSedangFullscreen(
        Boolean(elAktif && fullscreenRef.current && elAktif === fullscreenRef.current)
      );
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, [fullscreenRef]);

  const handleToggleFullscreen = async () => {
    const target = fullscreenRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else if (document.fullscreenElement === target) {
        await document.exitFullscreen();
      } else {
        await document.exitFullscreen();
        await target.requestFullscreen();
      }
    } catch {
      alert("Browser Anda tidak mendukung mode Full Screen untuk elemen ini.");
    }
  };

  const handleScreenshot = async () => {
    const target =
      (screenshotSelector
        ? (document.querySelector(screenshotSelector) as HTMLElement | null)
        : null) ||
      screenshotRef?.current ||
      fullscreenRef.current;

    if (!target || sedangCapture) return;

    setSedangCapture(true);
    setBerhasilCapture(false);
    try {
      const isAreaWidgetKhusus = Boolean(screenshotSelector);
      const captureW = Math.max(target.scrollWidth, target.clientWidth);
      const captureH = Math.max(target.scrollHeight, target.clientHeight);

      const dataUrl = await toPng(target, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: warnaLatarScreenshot,
        ...(isAreaWidgetKhusus
          ? {
              width: captureW,
              height: captureH,
              style: {
                overflow: "visible",
                width: `${captureW}px`,
                height: `${captureH}px`,
                maxHeight: "none",
              },
            }
          : {}),
        filter: (node) => {
          // Abaikan iframe eksternal (seperti OpenStreetMap) agar tidak terkena blokir CORS browser
          if (node instanceof HTMLElement && node.tagName === "IFRAME") {
            return false;
          }
          return true;
        },
      });

      const stempelWaktu = new Date()
        .toISOString()
        .replace(/[:.]/g, "-")
        .slice(0, 19);
      const link = document.createElement("a");
      link.download = `${namaFilePrefix}_${stempelWaktu}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setBerhasilCapture(true);
      setTimeout(() => setBerhasilCapture(false), 2500);
    } catch (err) {
      console.error("Gagal mengambil screenshot:", err);
      alert(
        `Gagal mengambil screenshot ${labelArea}. Pastikan tidak ada elemen eksternal yang diblokir.`
      );
    } finally {
      setSedangCapture(false);
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={handleToggleFullscreen}
        title={`Mode Layar Penuh ${labelArea}`}
        className={`px-3 py-1.5 rounded-xl font-black text-[11px] flex items-center gap-1.5 cursor-pointer border transition shadow-sm ${
          sedangFullscreen
            ? "bg-amber-400 text-slate-950 border-white"
            : "bg-slate-900 hover:bg-slate-800 text-sky-300 border-slate-700 hover:border-sky-400"
        }`}
      >
        {sedangFullscreen ? (
          <>
            <Minimize className="w-3.5 h-3.5" /> Keluar Full Screen
          </>
        ) : (
          <>
            <Maximize className="w-3.5 h-3.5" /> Full Screen {labelArea}
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleScreenshot}
        disabled={sedangCapture}
        title={`Unduh Screenshot PNG Khusus Area ${labelArea}`}
        className={`px-3 py-1.5 rounded-xl font-black text-[11px] flex items-center gap-1.5 cursor-pointer border transition shadow-sm disabled:opacity-60 ${
          berhasilCapture
            ? "bg-emerald-500 text-slate-950 border-emerald-300"
            : "bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-400/60"
        }`}
      >
        {sedangCapture ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Memproses...
          </>
        ) : berhasilCapture ? (
          <>
            <Check className="w-3.5 h-3.5" /> Tersimpan (.PNG)
          </>
        ) : (
          <>
            <Camera className="w-3.5 h-3.5" /> Screenshot {labelArea}
          </>
        )}
      </button>
    </div>
  );
};