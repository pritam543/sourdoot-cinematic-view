"use client";

import React, { useEffect, useState } from "react";

interface NavbarHeroProps {
  onNavigate?: (progress: number) => void;
  onJumpToSection?: (sectionId: string) => void;
}

export default function NavbarHero({
  onNavigate,
  onJumpToSection,
}: NavbarHeroProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-white/80 backdrop-blur-lg border-b border-[#0f1f18]/10 py-3.5 shadow-sm"
            : "bg-gradient-to-b from-white/75 via-white/35 to-transparent backdrop-blur-[2px] py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-10">
          {/* Top-Left Brand Wordmark with Sun Spin Hover */}
          <button
            type="button"
            onClick={() => onNavigate?.(0)}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/40 bg-amber-50 text-amber-600 shadow-sm transition-all duration-500 group-hover:rotate-90 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-[#0f1f18] transition-colors group-hover:text-amber-700">
                SOURDOOT
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-emerald-700">
                MSKVA Eco Energy · Indore
              </span>
            </div>
          </button>

          {/* Navigation Links with Animated Underline Hover */}
          <nav className="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium text-[#0f1f18]">
            {[
              { label: "About", id: "about-sourdoot" },
              { label: "Products", id: "products-sourdoot" },
              { label: "Contact", id: "contact-sourdoot" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToSection?.(item.id)}
                className="group relative hidden md:inline-block py-1 transition-colors hover:text-amber-700"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}

            <a
              href="https://wa.me/918109007361?text=Hello%20SOURDOOT%20-%20MSKVA%20ECO%20ENERGY%2C%20I%20would%20like%20to%20enquire%20about%20Solar%20Solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white shadow-md shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/30 active:translate-y-0"
            >
              WhatsApp Chat
            </a>
          </nav>
        </div>
      </header>

      {/* Bottom-Center Light Scroll Cue */}
      <div
        className={`pointer-events-none fixed bottom-7 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500 ${
          scrolled ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="rounded-full border border-[#0f1f18]/10 bg-white/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#0f1f18] shadow-sm backdrop-blur-md">
          Scroll to Explore Solar Solutions
        </span>
        <div className="h-8 w-[2px] overflow-hidden rounded-full bg-white/60">
          <div className="h-1/2 w-full animate-bounce bg-amber-500" />
        </div>
      </div>
    </>
  );
}