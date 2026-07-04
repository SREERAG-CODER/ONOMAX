"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050505]">
      {/* CSS glow animation */}
      <style>{`
        @keyframes pulse-aura {
          0%, 100% { opacity: 0.65; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.85; transform: translate(-50%, -50%) scale(1.12); }
        }
        .animate-pulse-aura {
          animation: pulse-aura 8s ease-in-out infinite;
        }
      `}</style>

      {/* ── Background: Fits Logo Theme ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle dark green/lime radial glow in the center-bottom to highlight the robot */}
        <div 
          className="absolute left-1/2 bottom-0 w-[550px] h-[550px] -translate-x-1/2 translate-y-1/4 rounded-full bg-lime-500/15 blur-[100px] animate-pulse-aura" 
        />
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: "linear-gradient(to right, #84cc16 1px, transparent 1px), linear-gradient(to bottom, #84cc16 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }}
        />
      </div>

      {/* ── ONOMEX Typography — Top Center (stays in the same position as before) ── */}
      <div
        className="absolute z-10 select-none pointer-events-none"
        style={{ top: "-230px", left: "50%", transform: "translateX(-50%)" }}
      >
        <Image
          src="/LOGO-NAME.svg"
          alt="ONOMEX"
          width={1254}
          height={1254}
          priority
          className="w-[clamp(280px,55vw,660px)] h-auto drop-shadow-2xl"
        />
      </div>

      {/* ── Robot looking up to ONOMEX — Centered, Still & Pinned to Bottom ── */}
      <div 
        className="absolute bottom-0 left-0 right-0 z-10 flex justify-center pointer-events-none"
      >
        <div 
          className="relative w-[clamp(320px,52vw,620px)] h-auto select-none"
        >
          <Image
            src="/chrome-robot-up.png"
            alt="ONOMEX Robotic Core"
            width={700}
            height={700}
            priority
            className="w-full h-auto object-contain mx-auto"
            style={{
              maskImage: "linear-gradient(to bottom, black 50%, transparent 92%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 92%)"
            }}
          />
        </div>
      </div>

      {/* ── Bottom Gradient Overlay to fade out the cut-off edge ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[180px] bg-gradient-to-t from-[#050505] via-[#050505]/85 to-transparent z-20 pointer-events-none" />

      {/* Scroll chevron (subtle visual indicator) */}
      <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 animate-bounce opacity-40">
        <svg width="18" height="10" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 2L12 12L22 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
