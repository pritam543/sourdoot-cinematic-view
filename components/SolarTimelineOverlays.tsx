"use client";

import React from "react";

export interface SolarChapter {
  id: string;
  label: string;
  tag: string;
  title: string;
  subtitle: string;
  metric: string;
  start: number;
  end: number;
  position: "left" | "right" | "bottom-left";
}

export const SOLAR_CHAPTERS: SolarChapter[] = [
  {
    id: "rooftop-solutions",
    label: "Rooftop Solar",
    tag: "01 / On-Grid & Off-Grid",
    title: "Rooftop Solar Solutions",
    subtitle:
      "End-to-end on-grid and off-grid rooftop solar installations engineered for homes, villas, and commercial buildings across Indore.",
    metric: "Residential & Commercial",
    start: 0.08,
    end: 0.24,
    position: "left",
  },
  {
    id: "home-lighting",
    label: "Home Lighting",
    tag: "02 / Clean Illumination",
    title: "Solar Home Lighting Systems",
    subtitle:
      "State-of-the-art solar home lighting systems providing reliable, uninterrupted, and energy-efficient illumination.",
    metric: "High-Efficiency LED & Solar",
    start: 0.28,
    end: 0.44,
    position: "right",
  },
  {
    id: "charge-controller",
    label: "Charge Controller",
    tag: "03 / Smart Power Regulation",
    title: "Charge Controller Units",
    subtitle:
      "Precision voltage regulation protecting batteries from overcharging or deep discharging for maximum system lifespan.",
    metric: "Optimal Voltage Control",
    start: 0.48,
    end: 0.64,
    position: "left",
  },
  {
    id: "street-and-pump",
    label: "Street & Water Pump",
    tag: "04 / Outdoor & Agri Solar",
    title: "Solar Street Lights & Water Pumps",
    subtitle:
      "Autonomous solar street lights for public spaces and high-output solar water pumps for agricultural and domestic needs.",
    metric: "Zero Grid Dependency",
    start: 0.68,
    end: 0.82,
    position: "right",
  },
  {
    id: "industrial-solar",
    label: "Industrial Systems",
    tag: "05 / Heavy-Duty Solar",
    title: "Industrial & Commercial Solar Systems",
    subtitle:
      "Manufactured in Indore by SOURDOOT – MSKVA ECO ENERGY under the 15-year industry leadership of Mr. Abhishek Pare.",
    metric: "Starting ₹28,500",
    start: 0.85,
    end: 0.98,
    position: "bottom-left",
  },
];

interface SolarTimelineOverlaysProps {
  progress: number;
  onSelectChapter: (targetProgress: number) => void;
}

export default function SolarTimelineOverlays({
  progress,
  onSelectChapter,
}: SolarTimelineOverlaysProps) {
  return (
    <>
      {/* Bright Frosted White Glassmorphism Story Cards */}
      <div className="pointer-events-none fixed inset-0 z-20 mx-auto max-w-7xl px-5 sm:px-10">
        {SOLAR_CHAPTERS.map((chapter) => {
          const fadeWindow = 0.035;
          let opacity = 0;

          if (progress >= chapter.start && progress <= chapter.end) {
            if (progress < chapter.start + fadeWindow) {
              opacity = (progress - chapter.start) / fadeWindow;
            } else if (progress > chapter.end - fadeWindow) {
              opacity = (chapter.end - progress) / fadeWindow;
            } else {
              opacity = 1;
            }
          }

          opacity = Math.max(0, Math.min(1, opacity));
          const translateY = (1 - opacity) * 18;

          const positionClasses =
            chapter.position === "right"
              ? "bottom-10 left-5 right-5 sm:left-auto sm:right-16 sm:bottom-14 sm:max-w-sm"
              : chapter.position === "bottom-left"
              ? "bottom-10 left-5 right-5 sm:right-auto sm:left-10 sm:bottom-14 sm:max-w-md"
              : "bottom-10 left-5 right-5 sm:right-auto sm:left-10 sm:bottom-14 sm:max-w-sm";

          return (
            <div
              key={chapter.id}
              aria-hidden={opacity === 0}
              style={{
                opacity,
                transform: `translate3d(0, ${translateY}px, 0)`,
                visibility: opacity > 0.01 ? "visible" : "hidden",
              }}
              className={`fixed ${positionClasses} rounded-2xl border border-white/80 bg-white/88 sm:bg-white/82 sm:backdrop-blur-md p-5 sm:p-6 text-[#0f1f18] shadow-[0_20px_50px_rgba(15,31,24,0.16)] transition-none will-change-transform`}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600">
                  {chapter.tag}
                </span>
                <span className="rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  {chapter.metric}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#0f1f18]">
                {chapter.title}
              </h2>

              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0f1f18]/75">
                {chapter.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Right-Side Interactive Chapter Dots with Hover Pill Reveal */}
      <aside
        aria-label="Solar Journey Chapters"
        className="fixed right-3 sm:right-6 top-1/2 z-30 -translate-y-1/2 flex flex-col items-end gap-3"
      >
        {SOLAR_CHAPTERS.map((chapter) => {
          const isActive =
            progress >= chapter.start - 0.02 && progress <= chapter.end + 0.02;
          const midProgress = (chapter.start + chapter.end) * 0.5;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(midProgress)}
              className="group flex items-center gap-2.5 py-1 focus:outline-none"
            >
              <span
                className={`hidden md:inline-block rounded-full border border-[#0f1f18]/10 bg-white/90 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] shadow-sm backdrop-blur-sm transition-all duration-300 ${
                  isActive
                    ? "opacity-100 translate-x-0 text-amber-700 font-bold"
                    : "opacity-0 translate-x-2 text-[#0f1f18]/80 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 group-hover:scale-125 ${
                  isActive
                    ? "h-7 w-2 bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.75)]"
                    : "h-2.5 w-2 bg-white/85 ring-1 ring-[#0f1f18]/20 group-hover:bg-amber-400"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}