"use client";

import React, { useEffect, useRef } from "react";

interface SourdootFogHeroProps {
    onJumpToSection?: (sectionId: string) => void;
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
};

export default function SourdootFogHero({
    onJumpToSection,
}: SourdootFogHeroProps) {
    const heroRef = useRef<HTMLElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const skyMRef = useRef<HTMLImageElement | null>(null);
    const skyNRef = useRef<HTMLImageElement | null>(null);
    const setMRef = useRef<HTMLDivElement | null>(null);
    const setNRef = useRef<HTMLDivElement | null>(null);
    const homeRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const heroEl = heroRef.current;
        const cv = canvasRef.current;
        if (!heroEl || !cv) return;

        const gl = cv.getContext("webgl2", {
            alpha: true,
            premultipliedAlpha: true,
            antialias: false,
        });

        const U: Record<string, WebGLUniformLocation | null> = {};

        if (gl) {
            const vs = `#version 300 es
      void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
            const fs = `#version 300 es
      precision highp float;
      uniform vec2 R;uniform float T,S,K;out vec4 O;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);p=mat2(.8,.6,-.6,.8)*p+5.3;for(int i=0;i<5;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
      void main(){
        vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;
        float asp=R.x/R.y;vec2 p=vec2(uv.x*asp,uv.y);
        float t=T*.05;
        vec2 w=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.8,t)+7.));
        float d=fbm(p*1.9+w*1.7+vec2(t*1.6,-t*1.1+S*.5));
        float e=fbm(p*.9-w+vec2(-t,t*.5)+3.);
        float low=smoothstep(.70,1.04,uv.y+(d-.5)*.34);
        float side=smoothstep(.2,.0,uv.x+(e-.5)*.28)+smoothstep(.8,1.,uv.x+(e-.5)*.28);
        side*=smoothstep(.25,.6,uv.y)*.2;
        float wisps=smoothstep(.5,.78,d)*smoothstep(.22,.5,uv.y)*smoothstep(.86,.6,uv.y)*.18;
        float rest=clamp(low+side+wisps,0.,1.);
        float front=1.02-S*.68;
        float rise=smoothstep(front-.02,front+.26,uv.y+(d-.5)*.5);
        float haze=S*(.3+.46*d);
        float a=clamp(max(rest,max(rise*.97,haze)),0.,1.);
        vec3 dayA=vec3(.97,.93,.84),dayB=vec3(.79,.78,.71);
        vec3 nitA=vec3(.40,.45,.57),nitB=vec3(.15,.19,.29);
        vec3 c=mix(mix(dayB,dayA,d*1.15),mix(nitB,nitA,d*1.1),K);
        float porch=exp(-dot((uv-vec2(.72,.74))*vec2(1.7,2.6),(uv-vec2(.72,.74))*vec2(1.7,2.6))*3.2);
        c=mix(c,vec3(.86,.55,.27),K*porch*.42*(1.-S));
        O=vec4(c*a,a);
      }`;

            const compile = (type: number, src: string) => {
                const sh = gl.createShader(type)!;
                gl.shaderSource(sh, src);
                gl.compileShader(sh);
                return sh;
            };
            const pr = gl.createProgram()!;
            gl.attachShader(pr, compile(gl.VERTEX_SHADER, vs));
            gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, fs));
            gl.linkProgram(pr);
            gl.useProgram(pr);
            for (const u of ["R", "T", "S", "K"]) {
                U[u] = gl.getUniformLocation(pr, u);
            }
        }

        const size = () => {
            if (!gl) return;
            const w = Math.round(Math.min(window.innerWidth, 960));
            const h = Math.round((w * window.innerHeight) / window.innerWidth);
            if (cv.width !== w || cv.height !== h) {
                cv.width = w;
                cv.height = h;
                gl.viewport(0, 0, w, h);
            }
        };
        window.addEventListener("resize", size);
        size();

        let targetP = 0;
        let smoothP = 0;
        let touchY = 0;
        let rafId = 0;

        // ~3 comfortable touchpad scrolls needed for full Day -> Night sequence
        const SCROLL_UNITS = 2200;

        const handleWheel = (e: WheelEvent) => {
            const atTop = window.scrollY <= 4;
            if (!atTop) return;

            if (e.deltaY > 0 && targetP < 0.999) {
                e.preventDefault();
                targetP = clamp(targetP + e.deltaY / SCROLL_UNITS, 0, 1);
            } else if (e.deltaY < 0 && targetP > 0.001) {
                e.preventDefault();
                targetP = clamp(targetP + e.deltaY / SCROLL_UNITS, 0, 1);
            }
        };

        const handleTouchStart = (e: TouchEvent) => {
            touchY = e.touches[0]?.clientY ?? 0;
        };

        const handleTouchMove = (e: TouchEvent) => {
            const atTop = window.scrollY <= 4;
            if (!atTop) return;

            const currentY = e.touches[0]?.clientY ?? 0;
            const deltaY = touchY - currentY;
            touchY = currentY;

            if (deltaY > 0 && targetP < 0.999) {
                e.preventDefault();
                targetP = clamp(targetP + deltaY / (SCROLL_UNITS * 0.65), 0, 1);
            } else if (deltaY < 0 && targetP > 0.001) {
                e.preventDefault();
                targetP = clamp(targetP + deltaY / (SCROLL_UNITS * 0.65), 0, 1);
            }
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: false });

        const loop = (now: number) => {
            smoothP += (targetP - smoothP) * 0.1;
            const vh = window.innerHeight || 1;

            // Stage 1 (0 -> 0.42): DAY house rises from below to full front
            const riseInP = smooth(0.0, 0.42, smoothP);
            let sinkY = (1 - riseInP) * 0.28;

            // Stage 2 (0.42 -> 0.54): Full DAY house holds cleanly
            // Stage 3 (0.54 -> 0.96): DAY -> NIGHT fog dip & swap
            const swapPoint = 0.74;
            const isNightNow = smoothP >= swapPoint;

            if (setMRef.current && setNRef.current) {
                setMRef.current.style.visibility = isNightNow ? "hidden" : "visible";
                setNRef.current.style.visibility = isNightNow ? "visible" : "hidden";
            }

            let fogSurge = 0;
            let uiDip = 0;
            if (smoothP > 0.54 && smoothP < 0.96) {
                if (smoothP < swapPoint) {
                    const x = smooth(0.54, swapPoint, smoothP);
                    sinkY = x * 0.24;
                } else {
                    const x = smooth(swapPoint, 0.96, smoothP);
                    sinkY = (1 - x) * 0.24;
                }
                fogSurge =
                    smooth(0.52, swapPoint, smoothP) *
                    (1 - smooth(swapPoint, 0.97, smoothP));
                uiDip =
                    smooth(0.56, swapPoint - 0.02, smoothP) *
                    (1 - smooth(swapPoint + 0.02, 0.93, smoothP)) *
                    0.6;
            }

            // Color blend: 0 = DAY, 1 = NIGHT
            const k = smooth(0.58, 0.88, smoothP);
            const k2 = smooth(0.64, 0.92, smoothP);

            // Clearly visible BG zoom-in while Day house rises (1.04 -> 1.28), stays fixed at 1.28 during Night too
            const skyScale = 1.04 + riseInP * 0.24;

            if (homeRef.current) {
                homeRef.current.style.transform = `translate3d(0, ${(sinkY * vh).toFixed(1)}px, 0)`;
            }
            if (skyMRef.current) {
                skyMRef.current.style.transform = `scale(${skyScale.toFixed(4)})`;
            }
            if (skyNRef.current) {
                skyNRef.current.style.transform = `scale(${skyScale.toFixed(4)})`;
                skyNRef.current.style.opacity = k.toFixed(3);
            }

            heroEl.style.setProperty("--k", k.toFixed(3));
            heroEl.style.setProperty("--k2", k2.toFixed(3));
            heroEl.style.setProperty("--dip", uiDip.toFixed(3));

            if (gl) {
                gl.uniform2f(U.R, cv.width, cv.height);
                gl.uniform1f(U.T, now / 1000);
                gl.uniform1f(U.S, fogSurge);
                gl.uniform1f(U.K, k);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
            }

            rafId = requestAnimationFrame(loop);
        };

        rafId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", size);
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
        };
    }, []);

    return (
        <section
            ref={heroRef}
            className="sr-hero"
            style={
                {
                    "--k": 0,
                    "--k2": 0,
                    "--dip": 0,
                    position: "relative",
                    height: "100svh",
                    width: "100%",
                    overflow: "hidden",
                    margin: 0,
                    padding: 0,
                    background: "#dce6f2",
                } as React.CSSProperties
            }
        >
            {/* Sky Layer (Zoom-in driven directly on each img so CSS rules never override) */}
            <div className="sr-layer sr-sky">
                <img
                    ref={skyMRef}
                    id="skyM"
                    alt=""
                    style={{
                        transform: "scale(1.04)",
                        transformOrigin: "center center",
                        willChange: "transform",
                    }}
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040343_a73684b4-3f71-4613-a843-c8be80fb1211.png&w=1600&q=80"
                />
                <img
                    ref={skyNRef}
                    id="skyN"
                    alt=""
                    style={{
                        opacity: 0,
                        transform: "scale(1.04)",
                        transformOrigin: "center center",
                        willChange: "transform, opacity",
                    }}
                    src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040308_f31964ab-ed8e-4ea4-90eb-3226c0859936.png&w=1600&q=80"
                />
            </div>

            {/* Moving House Layer */}
            <div
                ref={homeRef}
                className="sr-layer sr-home"
                style={{
                    transform: "translate3d(0, 28vh, 0)",
                    willChange: "transform",
                }}
            >
                {/* DAY House */}
                <div
                    className="sr-set"
                    ref={setMRef}
                    id="setM"
                    style={{ visibility: "visible" }}
                >
                    <div className="sr-layer sr-ground">
                        <img
                            alt=""
                            src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040259_1be34093-835e-4de4-b3a8-f875e6a74591.png&w=2560&q=85"
                        />
                    </div>
                    <img
                        className="sr-cut"
                        alt="SOURDOOT solar rooftop farmhouse in morning light"
                        src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040416_e3b05fa4-cc80-4a43-afde-8a0a053933e9.png&w=2560&q=85"
                    />
                </div>

                {/* NIGHT House */}
                <div
                    className="sr-set"
                    ref={setNRef}
                    id="setN"
                    style={{ visibility: "hidden" }}
                >
                    <div className="sr-layer sr-ground">
                        <img
                            alt=""
                            src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040211_c8fd4865-285e-4c1f-8a37-4bfe0771357b.png&w=2560&q=85"
                        />
                    </div>
                    <img
                        className="sr-cut"
                        alt="SOURDOOT solar rooftop farmhouse at dusk with warm amber windows"
                        src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040415_2ab95096-8c39-449f-b36c-17c2813815a4.png&w=2560&q=85"
                    />
                </div>
            </div>

            <div className="sr-tilt" />
            <canvas ref={canvasRef} id="sr-fog" aria-hidden="true" />

            <div className="sr-ui">
                <header className="sr-bar">
                    <a
                        className="sr-logo"
                        href="#"
                        aria-label="SOURDOOT MSKVA Eco Energy"
                        style={{
                            border: "none",
                            outline: "none",
                            boxShadow: "none",
                            background: "transparent",
                        }}
                    >
                        <svg
                            viewBox="0 0 40 40"
                            aria-hidden="true"
                            style={{ border: "none", outline: "none" }}
                        >
                            <g fill="color-mix(in srgb,#6d8f2a calc((1 - var(--k))*100%),#d8ee8e)">
                                <path id="sr-ray" d="M18.3 3.5h3.4l.9 8.4h-5.2Z" />
                                {[30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                                    <use key={deg} href="#sr-ray" transform={`rotate(${deg} 20 20)`} />
                                ))}
                            </g>
                        </svg>
                        SOURDOOT
                    </a>

                    <ul className="sr-links">
                        <li>
                            <button type="button" onClick={() => onJumpToSection?.("about-sourdoot")}>
                                About Us
                            </button>
                        </li>
                        <li>
                            <button type="button" onClick={() => onJumpToSection?.("products-sourdoot")}>
                                Products
                            </button>
                        </li>
                        <li>
                            <button type="button" onClick={() => onJumpToSection?.("contact-sourdoot")}>
                                Contact
                            </button>
                        </li>
                    </ul>

                    <div className="sr-side">
                        <a href="tel:+918109007361">+91 8109007361</a>
                        <a
                            className="sr-cta"
                            href="https://wa.me/918109007361?text=Hello%20SOURDOOT%20-%20MSKVA%20ECO%20ENERGY%2C%20I%20want%20an%20instant%20solar%20quote."
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Get Instant Quote
                        </a>
                    </div>
                </header>

                <h1 className="sr-h1">
                    <span className="l1">Up to ₹78,000 Subsidy</span>
                    <span>
                        <i>with Sourdoot</i> <span className="y">Solar</span>
                    </span>
                </h1>

                <div className="sr-dock">
                    <p className="sr-cap">
                        SOURDOOT – MSKVA ECO ENERGY · Indore, Harda, Khirkiya &amp; Shajapur.
                        <br />
                        PM Surya Ghar rooftop solar, industrial plants &amp; charge controllers.
                    </p>
                    <span
                        className="mt-4 text-[11px] font-medium uppercase tracking-[0.26em] opacity-70"
                        style={{ color: "var(--soft)" }}
                    >
                        Scroll to explore ↓
                    </span>
                </div>
            </div>
        </section>
    );
}