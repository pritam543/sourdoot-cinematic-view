"use client";

import React, { useCallback, useState } from "react";
import SourdootFogHero from "@/components/SourdootFogHero";
import SourdootTowerRide from "@/components/SourdootTowerRide";

const PRODUCTS = [
  {
    category: "Industrial Solar",
    title: "Industrial Solar Systems",
    price: "₹28,500",
    originalPrice: "₹30,000",
    description:
      "Heavy-duty industrial rooftop solar plants engineered for factories, mills, and warehouses across Indore & MP.",
    badge: "Top Pick",
  },
  {
    category: "Commercial Solar",
    title: "Commercial Solar Systems",
    price: "₹32,000",
    originalPrice: "₹35,000",
    description:
      "High-ROI commercial solar power plants built for offices, hospitals, schools, and showrooms.",
    badge: "Best Value",
  },
  {
    category: "On-Grid Systems",
    title: "SOLAR ON GRID SYSTEM",
    price: "₹1,80,000",
    originalPrice: "₹1,95,000",
    description:
      "Grid-tied rooftop solar system eligible for PM Surya Ghar Muft Bijli Yojana subsidy up to ₹78,000.",
    badge: "₹78,000 Subsidy",
  },
  {
    category: "Off-Grid Systems",
    title: "Solar Off Grid System",
    price: "₹85,000",
    originalPrice: "₹95,000",
    description:
      "Complete battery-backed off-grid solar system for uninterrupted 24/7 power in areas with frequent cuts.",
    badge: "Battery Backup",
  },
  {
    category: "Power Electronics",
    title: "Solar Inverter",
    price: "₹19,500",
    originalPrice: "₹22,000",
    description:
      "High-efficiency solar inverter engineered for stable AC output, smart MPPT tracking, and long life.",
    badge: "High Efficiency",
  },
  {
    category: "Public Lighting",
    title: "Solar Street Light",
    price: "₹3,140",
    originalPrice: "₹3,500",
    description:
      "All-weather dusk-to-dawn solar street lights for colonies, highways, farms, and industrial campuses.",
    badge: "Weatherproof",
  },
  {
    category: "Mounting Structure",
    title: "Solar Stand",
    price: "₹3,000",
    originalPrice: "₹5,000",
    description:
      "Corrosion-resistant heavy galvanized solar panel mounting structures for rooftop stability.",
    badge: "Heavy Duty",
  },
  {
    category: "Safety & Protection",
    title: "Electric Panel (ACDB / DCDB)",
    price: "₹1,200",
    originalPrice: "₹1,250",
    description:
      "Premium ACDB & DCDB protection boxes with fire-protection safety for reliable solar operation.",
    badge: "Fire Protected",
  },
  {
    category: "Custom EPC Solutions",
    title: "Zero Export & DG Sync On-Grid",
    price: "Custom Quote",
    originalPrice: "",
    description:
      "Advanced Solar On-Grid systems with Zero Export Device and Diesel Generator (DG) synchronization.",
    badge: "Industrial EPC",
  },
  {
    category: "Residential",
    title: "Residential Solar System",
    price: "Custom Quote",
    originalPrice: "",
    description:
      "Tailored rooftop solar systems for homes in Indore, Khirkiya, Harda & Shajapur with full net-metering.",
    badge: "PM Surya Ghar",
  },
  {
    category: "Agriculture",
    title: "Solar Water Pumps",
    price: "Custom Quote",
    originalPrice: "",
    description:
      "Reliable solar-powered water pumping systems ideal for agricultural irrigation and domestic supply.",
    badge: "Zero Bill",
  },
  {
    category: "Solar Essentials",
    title: "Solar Cell & Solar Lantern",
    price: "Custom Quote",
    originalPrice: "",
    description:
      "Portable solar lanterns and high-efficiency solar cells manufactured for rural and domestic backup.",
    badge: "Made in Indore",
  },
];

const LATEST_UPDATES = [
  {
    date: "Nov 20, 2026",
    tag: "Commissioned",
    title: "Successfully Commissioned Residential Solar System",
    description:
      "Another clean-energy rooftop installation powered on, helping homeowners slash monthly electricity bills.",
  },
  {
    date: "Nov 4, 2026",
    tag: "Khirkiya Project",
    title: "5KW Rooftop Solar Plant — Khirkiya",
    description:
      "High-generation 5KW on-grid solar plant successfully delivered and commissioned in Khirkiya.",
  },
  {
    date: "Oct 28, 2026",
    tag: "Safety Launch",
    title: "SOURDOOT Premium ACDB & DCDB Box With Fire Protection",
    description:
      "सोलर सिस्टम की सुरक्षा के लिए एक बेहतर कदम — upgraded fire-protected distribution boxes for maximum plant safety.",
  },
  {
    date: "Feb 19, 2026",
    tag: "Shajapur Client",
    title: "शाजापुर में श्रीमती पवित्रा जाधव ने अपनाया सौरदूत सोलर!",
    description:
      "Expanding clean solar adoption across Shajapur with trusted installation and dedicated after-sales support.",
  },
  {
    date: "Feb 18, 2026",
    tag: "Award",
    title: "Awarded as Solar EPC Company for Best Work in Harda District",
    description:
      "Recognized for excellence in residential, commercial, and industrial solar rooftop installations across Harda, Khirkiya & Indore.",
  },
  {
    date: "Feb 18, 2026",
    tag: "Govt Subsidy",
    title: "3KW Solar Plant — ₹78,000 Subsidy Under PM Surya Ghar",
    description:
      "Complete end-to-end subsidy filing, net-metering, and installation support for eligible homeowners.",
  },
];

const PROJECT_HIGHLIGHTS = [
  {
    capacity: "80 kW",
    type: "Industrial Solar System",
    location: "Indore, MP",
    note: "Large-scale industrial rooftop solar plant engineered and commissioned by Sourdoot Indore.",
  },
  {
    capacity: "5 kW",
    type: "On-Grid Rooftop Solar",
    location: "Khirkiya, MP",
    note: "Complete residential/commercial 5KW grid-tied installation with net metering.",
  },
  {
    capacity: "3 kW",
    type: "PM Surya Ghar Subsidy Plant",
    location: "Indore / Harda / Shajapur",
    note: "Eligible for up to ₹78,000 government subsidy with Sourdoot end-to-end support.",
  },
];

export default function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleJumpToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <main className="relative min-h-screen bg-[#f8f7f2] text-[#0f1f18] selection:bg-amber-400 selection:text-[#0f1f18]">
      {/* 1. WebGL2 Morning / Night Fog Hero (SOURDOOT Branding) */}
      <SourdootFogHero onJumpToSection={handleJumpToSection} />

      {/* 2. Real-Time Post-Hero Content */}
      <div className="relative z-30 border-t border-[#0f1f18]/10 bg-[#f8f7f2]">
        {/* PM SURYA GHAR SUBSIDY BANNER */}
        <section className="bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 px-6 py-5 text-[#0f1f18]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div className="text-sm sm:text-base font-semibold">
              सोलर लगवाएं प्रधानमंत्री सूर्यघर योजना के अंतर्गत{" "}
              <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-bold text-emerald-700">
                ₹78,000/-
              </span>{" "}
              तक की सब्सिडी का लाभ लें!
            </div>
            <a
              href="https://wa.me/918109007361?text=Hello%20Mr.%20Abhishek%20Pare%2C%20I%20want%20details%20about%20PM%20Surya%20Ghar%20%E2%82%B978%2C000%20Solar%20Subsidy."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#0f1f18] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
            >
              Claim Subsidy →
            </a>
          </div>
        </section>

        {/* ABOUT, AWARD & MENTOR SECTION */}
        <section
          id="about-sourdoot"
          className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                🏆 Awarded Best Solar EPC Company — Harda District
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f1f18]">
                SOURDOOT – MSKVA ECO ENERGY
              </h2>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
                Indore · Khirkiya · Harda · Shajapur
              </p>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#0f1f18]/80">
                Leading solar manufacturer and EPC company in Madhya Pradesh
                specializing in <strong>Solar Home Lighting Systems</strong>,{" "}
                <strong>Solar Street Lights</strong>,{" "}
                <strong>Solar Water Pumps</strong>,{" "}
                <strong>Charge Controller Units</strong>,{" "}
                <strong>Fire-Protected ACDB/DCDB Boxes</strong>, and{" "}
                <strong>On-Grid / Off-Grid Rooftop Solar Plants</strong>.
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0f1f18]/75">
                From residential PM Surya Ghar subsidy systems to 80 kW+
                industrial rooftop plants with DG synchronization and zero
                export devices, every project is engineered for maximum output
                and long-term savings.
              </p>
            </div>

            {/* Mentor Card: Mr. Abhishek Pare */}
            <div className="group lg:col-span-5 rounded-3xl border border-amber-500/25 bg-white p-7 sm:p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-[0_24px_48px_rgba(217,119,6,0.12)]">
              <span className="inline-block rounded-full border border-amber-500/30 bg-amber-50 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                Director &amp; Mentor
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-[#0f1f18]">
                Mr. Abhishek Pare
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Director at MSKVA ECO ENERGY · 15+ Years Exp.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#0f1f18]/75">
                Guided by 15 years of hands-on leadership in the solar energy
                domain, Mr. Abhishek Pare has propelled SOURDOOT – MSKVA ECO
                ENERGY to the forefront of solar manufacturing and rooftop EPC
                across Indore, Harda, Khirkiya, and Shajapur.
              </p>
              <a
                href="tel:+918109007361"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 hover:text-emerald-700"
              >
                Direct Call: +91 8109007361 →
              </a>
            </div>
          </div>
        </section>

        {/* REAL PROJECT HIGHLIGHTS */}
        <section className="border-t border-[#0f1f18]/10 bg-white px-6 py-16 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
              Proven Track Record
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0f1f18]">
              Featured Solar Installations
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {PROJECT_HIGHLIGHTS.map((proj) => (
                <div
                  key={proj.capacity}
                  className="rounded-2xl border border-[#0f1f18]/10 bg-[#f8f7f2] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/40 hover:bg-white hover:shadow-lg"
                >
                  <div className="text-3xl font-bold text-emerald-700">
                    {proj.capacity}
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-[#0f1f18]">
                    {proj.type}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-amber-600">
                    {proj.location}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#0f1f18]/75">
                    {proj.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FULL REAL-TIME PRODUCT CATALOG */}
        <section
          id="products-sourdoot"
          className="border-t border-[#0f1f18]/10 bg-[#f8f7f2] px-6 py-20 sm:px-10 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
                  Live Product Catalog
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f1f18]">
                  Products &amp; Indicative Pricing
                </h2>
              </div>
              <a
                href="https://www.sourdoot.com/all-products/1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 hover:underline"
              >
                View Official Store →
              </a>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((item) => (
                <div
                  key={item.title}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#0f1f18]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-amber-500/45 hover:shadow-[0_20px_40px_rgba(15,31,24,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-600">
                        {item.category}
                      </span>
                      <span className="rounded-full border border-[#0f1f18]/10 bg-[#f8f7f2] px-2.5 py-0.5 text-[10px] font-medium text-[#0f1f18]/75 transition-colors group-hover:border-emerald-500/30 group-hover:bg-emerald-50 group-hover:text-emerald-700">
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
                        `Hello SOURDOOT - MSKVA ECO ENERGY, I want a quote for ${item.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 transition-colors group-hover:text-emerald-700"
                    >
                      <span>Get Quote on WhatsApp</span>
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

        {/* 2nd Scroll-Locked Tower Ride Showcase (Sourdoot Real Data + Corner Pop-ups) */}
        <SourdootTowerRide />

        {/* LATEST 2026 UPDATES */}
        <section className="border-t border-[#0f1f18]/10 bg-white px-6 py-20 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">
              Latest News &amp; 2026 Milestones
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0f1f18]">
              Recent Installations &amp; Updates
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {LATEST_UPDATES.map((post) => (
                <article
                  key={post.title}
                  className="rounded-2xl border border-[#0f1f18]/10 bg-[#f8f7f2] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-emerald-700">{post.tag}</span>
                    <span className="text-[#0f1f18]/50">{post.date}</span>
                  </div>
                  <h3 className="mt-2.5 text-sm sm:text-base font-semibold text-[#0f1f18]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#0f1f18]/70">
                    {post.description}
                  </p>
                </article>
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
                  Connect With SOURDOOT – MSKVA ECO ENERGY
                </h2>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#0f1f18]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#0f1f18]/50">
                      Phone &amp; Landline
                    </div>
                    <a
                      href="tel:+918109007361"
                      className="mt-2 block text-base font-semibold text-[#0f1f18] hover:text-amber-600"
                    >
                      +91 8109007361
                    </a>
                    <a
                      href="tel:08048034116"
                      className="mt-1 block text-sm font-medium text-[#0f1f18]/75 hover:text-amber-600"
                    >
                      08048034116
                    </a>
                    <p className="mt-1.5 text-[11px] text-[#0f1f18]/50">
                      Please keep 0 before dialling the landline number.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#0f1f18]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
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

                  <div className="sm:col-span-2 rounded-2xl border border-[#0f1f18]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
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
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#0f1f18]/10 bg-white p-6 sm:p-8 shadow-sm">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live WhatsApp Support
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-[#0f1f18]">
                    Get Instant Solar Consultation
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0f1f18]/70">
                    Connect over WhatsApp for rooftop solar pricing, PM Surya
                    Ghar subsidy filing, or industrial solar surveys in Indore,
                    Harda, Khirkiya &amp; Shajapur.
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
                      Thank you for subscribing to SOURDOOT – MSKVA ECO ENERGY!
                    </p>
                  )}
                </form>
              </div>
            </div>

            <footer className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#0f1f18]/10 pt-8 text-xs text-[#0f1f18]/60">
              <div>
                © 2026 SOURDOOT – MSKVA ECO ENERGY · Indore, India · All Rights
                Reserved.
              </div>
              <div className="flex items-center gap-6">
                <a
                  href="https://www.sourdoot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0f1f18]"
                >
                  sourdoot.com
                </a>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="font-semibold text-amber-700 transition-transform duration-300 hover:-translate-y-0.5 hover:underline"
                >
                  Back to Top ↑
                </button>
              </div>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}