"use client";

import React, { useEffect, useRef, useState } from "react";

interface SolarScrollCanvasProps {
  totalFrames?: number;
  currentFrameRef: React.MutableRefObject<number>;
  onReady?: () => void;
}

export default function SolarScrollCanvas({
  totalFrames = 984,
  currentFrameRef,
  onReady,
}: SolarScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(
    new Array(totalFrames).fill(null)
  );
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const drawFrameToCanvas = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let bitmap = bitmapsRef.current[frameIndex];
    if (!bitmap) {
      for (let offset = 1; offset < 30; offset++) {
        if (frameIndex - offset >= 0 && bitmapsRef.current[frameIndex - offset]) {
          bitmap = bitmapsRef.current[frameIndex - offset];
          break;
        }
        if (
          frameIndex + offset < totalFrames &&
          bitmapsRef.current[frameIndex + offset]
        ) {
          bitmap = bitmapsRef.current[frameIndex + offset];
          break;
        }
      }
    }

    if (!bitmap) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = bitmap.width;
    const ih = bitmap.height;

    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cw - drawW) * 0.5;
    const offsetY = (ch - drawH) * 0.5;

    ctx.drawImage(bitmap, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);

      const current = Math.min(
        Math.max(currentFrameRef.current, 0),
        totalFrames - 1
      );
      drawFrameToCanvas(current);
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [totalFrames]);

  useEffect(() => {
    let isCancelled = false;
    const isMobile = window.innerWidth < 768;
    const folder = isMobile ? "mobile" : "desktop";
    const initialBatchSize = Math.min(60, totalFrames);
    let initialLoadedCount = 0;

    const fetchAndDecodeFrame = async (index: number): Promise<void> => {
      if (isCancelled || bitmapsRef.current[index]) return;
      const frameNumber = String(index + 1).padStart(4, "0");
      const url = `/frames/${folder}/frame_${frameNumber}.jpg`;

      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        if (isCancelled) {
          bitmap.close();
          return;
        }
        bitmapsRef.current[index] = bitmap;

        if (index === 0 && lastDrawnFrameRef.current === -1) {
          lastDrawnFrameRef.current = 0;
          drawFrameToCanvas(0);
        }
      } catch {
        // Ignore single frame hiccup
      }
    };

    const loadAllFrames = async () => {
      const initialIndices = Array.from(
        { length: initialBatchSize },
        (_, i) => i
      );

      await Promise.all(
        initialIndices.map(async (idx) => {
          await fetchAndDecodeFrame(idx);
          if (!isCancelled) {
            initialLoadedCount += 1;
            const pct = Math.min(
              100,
              Math.round((initialLoadedCount / initialBatchSize) * 100)
            );
            setLoadProgress(pct);
          }
        })
      );

      if (isCancelled) return;
      setIsLoaded(true);
      if (onReady) onReady();

      const concurrency = 8;
      let nextIndex = initialBatchSize;

      const worker = async () => {
        while (!isCancelled && nextIndex < totalFrames) {
          const currentIdx = nextIndex++;
          await fetchAndDecodeFrame(currentIdx);
        }
      };

      const workers = Array.from({ length: concurrency }, () => worker());
      await Promise.all(workers);
    };

    loadAllFrames();

    return () => {
      isCancelled = true;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      bitmapsRef.current.forEach((bmp) => {
        if (bmp) bmp.close();
      });
      bitmapsRef.current = new Array(totalFrames).fill(null);
    };
  }, [totalFrames]);

  useEffect(() => {
    const syncFrame = () => {
      const targetFrame = Math.min(
        Math.max(currentFrameRef.current, 0),
        totalFrames - 1
      );

      if (targetFrame !== lastDrawnFrameRef.current) {
        lastDrawnFrameRef.current = targetFrame;
        drawFrameToCanvas(targetFrame);
      }
      rafIdRef.current = requestAnimationFrame(syncFrame);
    };

    rafIdRef.current = requestAnimationFrame(syncFrame);
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [totalFrames]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 h-full w-full block pointer-events-none will-change-transform"
        style={{ transform: "translateZ(0)" }}
      />

      {/* Light Sunlit Preloader */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f8f7f2] text-[#0f1f18] transition-opacity duration-700 ${
          isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-amber-600">
          SOURDOOT · MSKVA ECO ENERGY
        </div>
        <div className="mb-4 text-[11px] uppercase tracking-[0.25em] text-[#0f1f18]/60">
          Indore · Full HD Clean Solar Experience
        </div>
        <div className="text-5xl font-light tabular-nums tracking-tight text-[#0f1f18]">
          {loadProgress}%
        </div>
        <div className="mt-5 h-[3px] w-56 overflow-hidden rounded-full bg-[#0f1f18]/10">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-150 ease-out"
            style={{ width: `${loadProgress}%` }}
          />
        </div>
      </div>
    </>
  );
}