"use client";

import React, { useEffect, useRef, useState } from "react";

const CDN =
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";

const STILLS = [
    "hf_20261213_152412_901ef06a-c597-4535-8085-8ac8a08beb68.png",
    "hf_20261213_152503_26bcfbd7-42a8-4f87-86dd-382db13582c7.png",
    "hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png",
    "hf_20261213_152505_d2b56638-548d-4a55-8c4b-aac2d9bdf57e.png",
    "hf_20261213_155001_c4056915-14ea-4636-9e7e-05c4fbf296a9.png",
    "hf_20261213_152652_cbe78d90-364b-4c1e-869a-817819435823.png",
    "hf_20261213_152510_24a549a4-c8ef-4000-88b8-059e24f5d0ed.png",
].map(
    (file) =>
        `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(
            CDN + file
        )}&w=1800&q=80`
);

const IMG_AR = 2688 / 1520;

// Smooth vertical elevator rise feel (bottom-to-top pans + crossfades)
const KEYS: number[][][] = [
    [
        [0, 1, 1.02, 0, 0],
        [1.1, 1, 1.06, 0, -0.02],
        [1.8, 1, 1.38, 0, -0.19],
        [2.1, 0, 1.5, 0, -0.26],
    ],
    [
        [1.7, 0, 1.24, 0, 0.12],
        [2.05, 1, 1.12, 0, -0.01],
        [2.6, 1, 1.32, 0, -0.08],
        [3.2, 1, 1.75, 0, -0.34],
        [3.5, 0, 2.0, 0, -0.42],
    ],
    [
        [3.15, 0, 1.08, 0, 0.08],
        [3.5, 1, 1.04, 0, 0],
        [4.25, 1, 1.14, 0, -0.04],
        [4.68, 0, 1.42, 0, 0.22],
    ],
    [
        [4.4, 0, 1.38, 0, -0.2],
        [4.8, 1, 1.28, 0, -0.14],
        [5.85, 1, 1.06, 0, 0],
        [6.55, 1, 1.1, 0, -0.03],
        [7.0, 0, 1.14, 0, -0.05],
    ],
    [
        [6.45, 0, 1.08, 0, 0.05],
        [7.0, 1, 1.08, 0, 0],
        [7.95, 1, 1.16, 0, -0.05],
        [8.48, 0, 1.42, 0, 0.2],
    ],
    [
        [8.18, 0, 1.42, 0, -0.2],
        [8.55, 1, 1.24, 0, -0.1],
        [9.0, 1, 1.06, 0, 0],
        [9.35, 0, 1.06, 0, 0],
    ],
    [
        [9.0, 0, 1.1, 0, 0.03],
        [9.35, 1, 1.04, 0, 0],
        [10, 1, 1.0, 0, 0],
    ],
];

const POPUP_CARDS = [
    {
        inT: 0.35,
        outT: 2.15,
        badge: "INDORE · MP",
        title: "Solar EPC Excellence",
        desc: "Awarded Best Solar EPC Company in Harda District — powering homes & factories across Madhya Pradesh.",
        stat: "15+ Yrs",
    },
    {
        inT: 2.2,
        outT: 4.15,
        badge: "PM SURYA GHAR",
        title: "Up to ₹78,000 Subsidy",
        desc: "Complete end-to-end subsidy filing, net-metering & rooftop installation for homes in Indore, Harda & Shajapur.",
        stat: "₹78,000",
    },
    {
        inT: 4.2,
        outT: 6.35,
        badge: "INDUSTRIAL EPC",
        title: "80 kW+ Rooftop Plants",
        desc: "Engineered with Zero Export Devices & DG Synchronization for factories, mills & commercial hubs.",
        stat: "80 kW+",
    },
    {
        inT: 6.4,
        outT: 8.65,
        badge: "SAFETY FIRST",
        title: "Fire-Protected ACDB / DCDB",
        desc: "Premium Sourdoot protection boxes ensuring 24/7 safe operation across peak summer & monsoon loads.",
        stat: "24/7",
    },
];

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) =>
    x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

function sampleKeys(keys: number[][], t: number) {
    if (t <= keys[0][0]) {
        return keys[0][0] === 0
            ? [keys[0][1], keys[0][2], keys[0][3], keys[0][4]]
            : [0, keys[0][2], keys[0][3], keys[0][4]];
    }
    const last = keys[keys.length - 1];
    if (t >= last[0]) {
        return last[0] === 10
            ? [last[1], last[2], last[3], last[4]]
            : [0, last[2], last[3], last[4]];
    }
    for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i];
        const b = keys[i + 1];
        if (t >= a[0] && t <= b[0]) {
            const f = ease((t - a[0]) / Math.max(b[0] - a[0], 0.0001));
            return [
                a[1] + (b[1] - a[1]) * f,
                a[2] + (b[2] - a[2]) * f,
                a[3] + (b[3] - a[3]) * f,
                a[4] + (b[4] - a[4]) * f,
            ];
        }
    }
    return [0, 1, 0, 0];
}

export default function SourdootTowerRide() {
    const wrapperRef = useRef<HTMLElement | null>(null);
    const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
    const traceRef = useRef<HTMLDivElement | null>(null);
    const progressBarRef = useRef<HTMLDivElement | null>(null);
    const pctRef = useRef<HTMLSpanElement | null>(null);
    const kwRef = useRef<HTMLSpanElement | null>(null);

    const [popupIdx, setPopupIdx] = useState<number>(0);
    const [phaseLabel, setPhaseLabel] = useState<string>("ROOFTOP SOLAR");
    const [showFinale, setShowFinale] = useState<boolean>(false);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        let W = window.innerWidth;
        let H = window.innerHeight;
        let iw = W;
        let ih = W / IMG_AR;

        // Pre-calculate image cover dimensions ONLY on load & resize (fixes scroll stutter!)
        const updateSizes = () => {
            W = window.innerWidth;
            H = window.innerHeight;
            if (W / H > IMG_AR) {
                iw = W;
                ih = W / IMG_AR;
            } else {
                ih = H;
                iw = H * IMG_AR;
            }
            const wPx = `${Math.ceil(iw)}px`;
            const hPx = `${Math.ceil(ih)}px`;
            for (let k = 0; k < KEYS.length; k++) {
                const img = layerRefs.current[k]?.firstElementChild as HTMLImageElement | null;
                if (img) {
                    img.style.width = wPx;
                    img.style.height = hPx;
                }
            }
        };
        updateSizes();
        window.addEventListener("resize", updateSizes);

        let targetT = 0;
        let curT = 0;
        let touchY = 0;
        let rafId = 0;

        let lastPopupIdx = 0;
        let lastPhase = "ROOFTOP SOLAR";
        let lastFinale = false;

        const SCROLL_SPAN = 1900;

        const isSectionCentered = () => {
            const rect = wrapper.getBoundingClientRect();
            return rect.top <= 45 && rect.bottom >= window.innerHeight - 45;
        };

        const handleWheel = (e: WheelEvent) => {
            if (!isSectionCentered()) return;

            if (e.deltaY > 0 && targetT < 9.99) {
                e.preventDefault();
                const rect = wrapper.getBoundingClientRect();
                if (Math.abs(rect.top) > 2) window.scrollBy({ top: rect.top, behavior: "auto" });
                targetT = clamp(targetT + (e.deltaY / SCROLL_SPAN) * 10, 0, 10);
            } else if (e.deltaY < 0 && targetT > 0.01) {
                e.preventDefault();
                const rect = wrapper.getBoundingClientRect();
                if (Math.abs(rect.top) > 2) window.scrollBy({ top: rect.top, behavior: "auto" });
                targetT = clamp(targetT + (e.deltaY / SCROLL_SPAN) * 10, 0, 10);
            }
        };

        const handleTouchStart = (e: TouchEvent) => {
            touchY = e.touches[0]?.clientY ?? 0;
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (!isSectionCentered()) return;
            const currentY = e.touches[0]?.clientY ?? 0;
            const deltaY = touchY - currentY;
            touchY = currentY;

            if (deltaY > 0 && targetT < 9.99) {
                e.preventDefault();
                targetT = clamp(targetT + (deltaY / (SCROLL_SPAN * 0.65)) * 10, 0, 10);
            } else if (deltaY < 0 && targetT > 0.01) {
                e.preventDefault();
                targetT = clamp(targetT + (deltaY / (SCROLL_SPAN * 0.65)) * 10, 0, 10);
            }
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: false });

        const loop = () => {
            curT += (targetT - curT) * 0.12;
            if (Math.abs(targetT - curT) < 0.002) curT = targetT;

            // Pure GPU transform & opacity loop (zero layout thrash)
            for (let k = 0; k < KEYS.length; k++) {
                const el = layerRefs.current[k];
                if (!el) continue;
                let [op, sc, panX, panY] = sampleKeys(KEYS[k], curT);

                if (k === 6 && iw * sc > W * 1.3) {
                    const f = W / H < 0.6 ? 0.7 : 0.645;
                    panX += ((0.5 - f) * iw * sc) / W;
                }

                const maxX = Math.max(0, (iw * sc - W) / 2 / W);
                const maxY = Math.max(0, (ih * sc - H) / 2 / H);
                panX = clamp(panX, -maxX, maxX);
                panY = clamp(panY, -maxY, maxY);

                el.style.opacity = op.toFixed(3);
                el.style.visibility = op <= 0.002 ? "hidden" : "visible";
                el.style.transform = `translate3d(${(panX * W).toFixed(1)}px, ${(
                    panY * H
                ).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            }

            if (traceRef.current) {
                const tk = clamp((curT - 9.35) / 0.55);
                traceRef.current.style.opacity = String(Math.min(1, tk * 3));
                traceRef.current.style.transform = `scaleY(${ease(tk).toFixed(3)})`;
            }

            // Direct DOM updates for bar & counters (avoids React re-render lag)
            const pct = Math.round((curT / 10) * 100);
            if (progressBarRef.current) {
                progressBarRef.current.style.width = `${pct}%`;
            }
            if (pctRef.current) {
                pctRef.current.textContent = `${pct}%`;
            }
            if (kwRef.current) {
                kwRef.current.textContent =
                    curT < 4.3
                        ? "GROUND"
                        : `${Math.min(80, Math.round(5 + ((curT - 4.3) / 3.2) * 75))} kW`;
            }

            // React state only updates when discrete labels/cards change
            const nextPopup = POPUP_CARDS.findIndex(
                (c) => curT >= c.inT && curT <= c.outT
            );
            if (nextPopup !== lastPopupIdx) {
                lastPopupIdx = nextPopup;
                setPopupIdx(nextPopup);
            }

            const nextPhase =
                curT < 1.8
                    ? "ROOFTOP SOLAR"
                    : curT < 3.6
                        ? "PM SURYA GHAR"
                        : curT < 5.8
                            ? "COMMERCIAL EPC"
                            : curT < 7.8
                                ? "80 kW INDUSTRIAL"
                                : curT < 9.2
                                    ? "24/7 ECO BACKUP"
                                    : "SOURDOOT FINALE";
            if (nextPhase !== lastPhase) {
                lastPhase = nextPhase;
                setPhaseLabel(nextPhase);
            }

            const nextFinale = curT >= 9.15;
            if (nextFinale !== lastFinale) {
                lastFinale = nextFinale;
                setShowFinale(nextFinale);
            }

            rafId = requestAnimationFrame(loop);
        };

        rafId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", updateSizes);
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, []);

    const activePopup = popupIdx >= 0 ? POPUP_CARDS[popupIdx] : null;

    return (
        <section
            ref={wrapperRef}
            id="sourdoot-experience"
            className="relative h-[100svh] w-full overflow-hidden bg-[#1d2f57] text-white select-none"
        >
            {/* 7 Scene Layers (Preloaded for instant crossfade) */}
            <div className="absolute inset-0 bg-[#24396b]">
                {STILLS.map((src, idx) => (
                    <div
                        key={src}
                        ref={(el) => {
                            layerRefs.current[idx] = el;
                        }}
                        className="absolute inset-0 opacity-0 will-change-transform"
                    >
                        <img
                            src={src}
                            alt=""
                            loading="eager"
                            decoding="async"
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none block"
                        />
                    </div>
                ))}

                {/* Night Finale Edge Light Trace */}
                <div
                    ref={traceRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[22.8%] bottom-[12.5%] h-[70%] w-[3px] origin-bottom rounded-full opacity-0"
                    style={{
                        background:
                            "linear-gradient(0deg, rgba(255,226,180,.25), #fff6e6 70%, #fff)",
                        boxShadow:
                            "0 0 12px rgba(255,214,150,.9), 0 0 28px rgba(255,196,120,.55)",
                    }}
                />

                {/* Gradient Vignette */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(20,32,66,.5) 0%, rgba(20,32,66,0) 28%, rgba(20,32,66,0) 70%, rgba(20,32,66,.65) 100%)",
                    }}
                />
            </div>

            {/* HUD UI Layer */}
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-5 sm:p-10">
                {/* Top Bar */}
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <span className="inline-block rounded-full border border-[#b9acd8]/40 bg-[#1f2f5c]/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#e8e7ee] backdrop-blur-md">
                            SOURDOOT · MSKVA ECO ENERGY
                        </span>
                        <h2
                            className={`mt-3 font-serif text-3xl sm:text-5xl font-normal leading-tight tracking-tight transition-all duration-700 ${phaseLabel !== "ROOFTOP SOLAR" && !showFinale
                                ? "opacity-0 -translate-y-4 blur-sm"
                                : "opacity-100 translate-y-0"
                                }`}
                        >
                            {showFinale ? "POWER ABOVE LIMITS." : "CLEAN SOLAR JOURNEY."}
                        </h2>
                    </div>

                    <a
                        href="tel:+918109007361"
                        className="pointer-events-auto hidden sm:inline-flex items-center rounded-full bg-[#b9acd8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1f2f5c] shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:bg-white"
                    >
                        +91 8109007361
                    </a>
                </div>

                {/* Bottom Counter + Right Corner Pop-Up */}
                <div className="flex items-end justify-between gap-6">
                    <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b9acd8]">
                            {phaseLabel}
                        </div>
                        <div className="mt-1 flex items-baseline gap-3">
                            <span
                                ref={kwRef}
                                className="text-3xl sm:text-5xl font-light tracking-tight tabular-nums"
                            >
                                GROUND
                            </span>
                            <span
                                ref={pctRef}
                                className="text-xs font-medium text-white/65 tabular-nums"
                            >
                                0%
                            </span>
                        </div>
                        <div className="mt-3 h-[2px] w-44 sm:w-64 overflow-hidden rounded-full bg-white/20">
                            <div
                                ref={progressBarRef}
                                className="h-full w-0 bg-[#b9acd8]"
                            />
                        </div>
                    </div>

                    <div className="max-w-xs sm:max-w-sm">
                        {activePopup && !showFinale && (
                            <div className="pointer-events-auto rounded-2xl border border-white/25 bg-[#162042]/70 p-4 sm:p-5 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-[#b9acd8]/70">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b9acd8]">
                                        {activePopup.badge}
                                    </span>
                                    <span className="rounded-full bg-[#b9acd8]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#e8e7ee]">
                                        {activePopup.stat}
                                    </span>
                                </div>
                                <h3 className="mt-2 text-base sm:text-lg font-semibold text-white">
                                    {activePopup.title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                                    {activePopup.desc}
                                </p>
                            </div>
                        )}

                        {showFinale && (
                            <div className="pointer-events-auto flex flex-col sm:flex-row gap-3">
                                <a
                                    href="https://wa.me/918109007361?text=Hello%20SOURDOOT%20-%20MSKVA%20ECO%20ENERGY%2C%20I%20want%20to%20book%20a%20solar%20site%20survey."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center rounded-full bg-[#b9acd8] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1f2f5c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                                >
                                    Book Free Survey
                                </a>
                                <a
                                    href="https://www.sourdoot.com/all-products/1"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center rounded-full border border-white/75 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#1f2f5c]"
                                >
                                    View Store
                                </a>
                            </div>
                        )}

                        {!activePopup && !showFinale && (
                            <div className="text-right text-[11px] font-medium uppercase tracking-[0.24em] text-white/70">
                                Scroll to ride ↓
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}