"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SolarScrollCanvas from "@/components/SolarScrollCanvas";
import NavbarHero from "@/components/NavbarHero";
import SolarTimelineOverlays from "@/components/SolarTimelineOverlays";
import { useLenisScroll } from "@/hooks/useLenisScroll";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 984;

const PRODUCTS = [
  {
    category: "Industrial & Commercial",
    title: "Industrial Solar Systems",
    price: "₹28,500",
    originalPrice: "₹30,000",
    description:
      "High-capacity industrial and commercial solar plants engineered for factories, warehouses, and institutions in Indore.",
    badge: "Featured",
  },
  {
    category: "On-Grid & Off-Grid",
    title: "Rooftop Solar Solutions",
    price: "Custom Quote",
    originalPrice: "",
    description:
      "Complete rooftop solar solutions for both on-grid and off-grid applications, empowering homes and businesses to cut electricity costs.",
    badge: "Popular",
  },
  {
    category: "Residential Lighting",
    title: "Solar Home Lighting Systems",
    price: "Enquire Now",
    originalPrice: "",
    description:
      "State-of-the-art solar home lighting systems offering a reliable and energy-efficient source of clean light for homes.",
    badge: "Manufactured in Indore",
  },
  {
    category: "Public Infrastructure",
    title: "Solar Street Lights",
    price: "Enquire Now",
    originalPrice: "",
    description:
      "Durable, dusk-to-dawn solar street lights harnessing solar energy for streets, campuses, and industrial layouts.",
    badge: "Weatherproof",
  },
  {
    category: "Agriculture & Domestic",
    title: "Solar Water Pump",
    price: "Enquire Now",
    originalPrice: "",
    description:
      "Efficient water pumping solutions powered by solar energy, ideal for agricultural irrigation and domestic water supply.",
    badge: "High Output",
  },
  {
    category: "Power Electronics",
    title: "Charge Controller Unit",
    price: "Enquire Now",
    originalPrice: "",
    description:
      "Precision charge controller units that regulate voltage and prevent overcharging or deep discharging for optimal battery life.",
    badge: "In-House Tech",
  },
  {
    category: "Thermal & Electrical",
    title: "Solar Water Heater & Electricals",
    price: "Enquire Now",
    originalPrice: "",
    description:
      "High-efficiency solar water heaters and specialized solar electrical components built for long-term reliability.",
    badge: "Eco Series",
  },
];

export default function HomePage() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const currentFrameRef = useRef<number>(0);
  const lastUiProgressRef = useRef<number>(0);

  const [isReady, setIsReady] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const lenisRef = useLenisScroll(isReady);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        onUpdate: (self) => {
          const p = self.progress;

          const nextFrame = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.floor(p * (TOTAL_FRAMES - 1)))
          );
          currentFrameRef.current = nextFrame;

          if (Math.abs(p - lastUiProgressRef.current) > 0.002) {
            lastUiProgressRef.current = p;
            setScrollProgress(p);
          }
        },
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleNavigateToProgress = useCallback(
    (targetProgress: number) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const scrollableDistance = container.offsetHeight - window.innerHeight;
      const targetScrollY =
        containerTop +
        scrollableDistance * Math.min(Math.max(targetProgress, 0), 1);

      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetScrollY, { duration: 1.4 });
      } else {
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      }
    },
    [lenisRef]
  );

  const handleJumpToSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.4 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenisRef]
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <main className="relative min-h-screen bg-[#f8f7f2] text-[#0f1f18] selection:bg-amber-400 selection:text-[#0f1f18]">
      {/* 1. Full 1080p HD Hardware-Accelerated 120FPS Canvas + Light Preloader */}
      <SolarScrollCanvas
        totalFrames={TOTAL_FRAMES}
        currentFrameRef={currentFrameRef}
        onReady={() => setIsReady(true)}
      />

      {/* 2. Ultra-Clean Transparent Frame (No dark overlay so HD video shines at 100% brightness) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at center, transparent 74%, rgba(248, 247, 242, 0.22) 100%)",
        }}
      />

      {/* 3. Light Frosted Top Navbar & Bottom Scroll Cue */}
      <NavbarHero
        onNavigate={handleNavigateToProgress}
        onJumpToSection={handleJumpToSection}
      />

      {/* 4. Scroll-Driven Light Glassmorphism Story Cards & Floating Chapter Dots */}
      <SolarTimelineOverlays
        progress={scrollProgress}
        onSelectChapter={handleNavigateToProgress}
      />

      {/* 5. Tall Scroll Scrubbing Track */}
      <section
        ref={scrollContainerRef}
        aria-label="SOURDOOT MSKVA Eco Energy Walkthrough"
        className="relative z-0 h-[750vh] w-full"
      />

      {/* 6. Light Sunlit Post-Walkthrough Content: About, Mentor, Products, Contact & Footer */}
      <div className="relative z-30 border-t border-[#0f1f18]/10 bg-[#f8f7f2]">
        {/* ABOUT & MENTOR SECTION */}
        <section
          id="about-sourdoot"
          className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
                About SOURDOOT · MSKVA ECO ENERGY
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f1f18]">
                The Best Solar Manufacturer in Indore
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#0f1f18]/80">
                <strong className="font-semibold text-[#0f1f18]">
                  SOURDOOT - MSKVA ECO ENERGY
                </strong>{" "}
                is a leading manufacturer in the solar energy sector, dedicated to
                manufacturing cutting-edge Solar Home Lighting Systems, Solar
                Street Lights, Solar Water Pumps, Charge Controller Units, and
                delivering comprehensive Rooftop Solar Solutions for both
                on-grid and off-grid systems.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#0f1f18]/75">
                Our commitment lies in advancing clean energy adoption across
                Indore and Madhya Pradesh by providing reliable, efficient, and
                cost-effective solar solutions tailored for residential,
                commercial, agricultural, and industrial needs.
              </p>
            </div>

            {/* Interactive Hover Mentor Card: Mr. Abhishek Pare */}
            <div className="group lg:col-span-5 rounded-3xl border border-amber-500/25 bg-white p-7 sm:p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-[0_24px_48px_rgba(217,119,6,0.12)]">
              <span className="inline-block rounded-full border border-amber-500/30 bg-amber-50 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                About Our Mentor
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-[#0f1f18]">
                Mr. Abhishek Pare
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                15+ Years in Solar Energy Domain
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#0f1f18]/75">
                Our journey is guided by the expertise of Mr. Abhishek Pare, an
                industry veteran with a remarkable 15 years of experience in the
                solar energy domain. His vision and leadership have propelled
                SOURDOOT - MSKVA ECO ENERGY to the forefront of solar
                manufacturing and sustainable innovation.
              </p>
            </div>
          </div>
        </section>

        {/* PRODUCT RANGE SECTION WITH HOVER ELEVATION & ARROW MOTION */}
        <section
          id="products-sourdoot"
          className="border-t border-[#0f1f18]/10 bg-white px-6 py-20 sm:px-10 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
                  Our Product Range
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f1f18]">
                  Engineered Solar Systems &amp; Manufacturing
                </h2>
              </div>
              <span className="text-xs font-medium text-[#0f1f18]/60">
                Residential · Commercial · Industrial · Agricultural
              </span>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((item) => (
                <div
                  key={item.title}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#0f1f18]/10 bg-[#f8f7f2] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-amber-500/45 hover:bg-white hover:shadow-[0_20px_40px_rgba(15,31,24,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600">
                        {item.category}
                      </span>
                      <span className="rounded-full border border-[#0f1f18]/10 bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#0f1f18]/75 transition-colors group-hover:border-emerald-500/30 group-hover:bg-emerald-50 group-hover:text-emerald-700">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-[#0f1f18] transition-colors group-hover:text-amber-700">
                      {item.title}
                    </h3>

                    <div className="mt-2 flex items-baseline gap-2.5">
                      <span className="text-base font-bold text-emerald-700">
                        {item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-[#0f1f18]/40 line-through">
                          {item.originalPrice}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#0f1f18]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#0f1f18]/10 flex items-center justify-between">
                    <a
                      href={`https://wa.me/918109007361?text=${encodeURIComponent(
                        `Hello SOURDOOT - MSKVA ECO ENERGY, I am interested in ${item.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 transition-colors group-hover:text-emerald-700"
                    >
                      <span>Enquire on WhatsApp</span>
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT US & INDORE LOCATION SECTION */}
        <section
          id="contact-sourdoot"
          className="border-t border-[#0f1f18]/10 bg-[#f8f7f2] px-6 py-20 sm:px-10 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
                  Contact Us · Indore
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f1f18]">
                  Connect With SOURDOOT - MSKVA ECO ENERGY
                </h2>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#0f1f18]/10 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0f1f18]/50">
                      Phone &amp; Landline
                    </div>
                    <a
                      href="tel:+918109007361"
                      className="mt-2 block text-base font-semibold text-[#0f1f18] transition-colors hover:text-amber-600"
                    >
                      +91 8109007361
                    </a>
                    <a
                      href="tel:08048034116"
                      className="mt-1 block text-sm font-medium text-[#0f1f18]/75 transition-colors hover:text-amber-600"
                    >
                      08048034116
                    </a>
                    <p className="mt-1.5 text-[11px] text-[#0f1f18]/50">
                      Please keep 0 before dialling the landline number.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#0f1f18]/10 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0f1f18]/50">
                      Email &amp; Hours
                    </div>
                    <a
                      href="mailto:mskvaecoenergy@rediffmail.com"
                      className="mt-2 block break-all text-sm font-semibold text-amber-700 hover:underline"
                    >
                      mskvaecoenergy@rediffmail.com
                    </a>
                    <p className="mt-2 text-xs font-semibold text-emerald-700">
                      Open: Sun – Sat · 10:00 AM – 7:00 PM
                    </p>
                  </div>

                  <div className="sm:col-span-2 rounded-2xl border border-[#0f1f18]/10 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0f1f18]/50">
                      Manufacturing &amp; Office Address
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-medium text-[#0f1f18]/90">
                      Plot No. 672, North Avenue Industrial, Khatipura, Indore,
                      452010, Madhya Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Live WhatsApp & Newsletter Box */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#0f1f18]/10 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-lg">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live WhatsApp Support
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-[#0f1f18]">
                    Get Instant Solar Consultation
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0f1f18]/70">
                    Connect over WhatsApp to discuss rooftop solar capacity,
                    industrial pricing, or custom solar manufacturing in Indore.
                  </p>

                  <a
                    href="https://wa.me/918109007361?text=Hello%20SOURDOOT%20-%20MSKVA%20ECO%20ENERGY%2C%20I%20want%20to%20discuss%20a%20solar%20requirement."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-center rounded-full bg-emerald-600 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-lg"
                  >
                    Live WhatsApp Chat
                  </a>
                </div>

                <form
                  onSubmit={handleSubscribe}
                  className="mt-8 border-t border-[#0f1f18]/10 pt-6"
                >
                  <label className="block text-[10px] font-bold uppercase tracking-[0.24em] text-[#0f1f18]/60">
                    Subscribe to Our Newsletter
                  </label>
                  <div className="mt-2.5 flex gap-2">
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-full border border-[#0f1f18]/15 bg-[#f8f7f2] px-4 py-2.5 text-xs text-[#0f1f18] placeholder:text-[#0f1f18]/45 focus:border-amber-500 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-600"
                    >
                      Subscribe
                    </button>
                  </div>
                  {subscribed && (
                    <p className="mt-2 text-xs font-medium text-emerald-700">
                      Thank you for subscribing to SOURDOOT - MSKVA ECO ENERGY!
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Bottom Footer Bar */}
            <footer className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#0f1f18]/10 pt-8 text-xs text-[#0f1f18]/60">
              <div>
                © 2026 SOURDOOT - MSKVA ECO ENERGY · Indore, India · All Rights
                Reserved.
              </div>
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => handleNavigateToProgress(0)}
                  className="font-semibold text-amber-700 transition-transform duration-300 hover:-translate-y-0.5 hover:underline"
                >
                  Back to Top Walkthrough ↑
                </button>
              </div>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}