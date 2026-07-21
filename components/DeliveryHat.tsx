"use client";

import { useEffect, useRef, useState } from "react";

export default function DeliveryHat() {
  const [flying, setFlying] = useState(false);
  const flightId = useRef(0);

  useEffect(() => {
    const onSummon = (e: Event) => {
      const detail = (e as CustomEvent).detail as { targetId: string };
      const target = document.getElementById(detail.targetId);
      if (!target) return;

      flightId.current += 1;
      setFlying(true);

      // Scroll around midway so the hat "delivers" the viewer to the section
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 2400);

      setTimeout(() => setFlying(false), 5500);
    };

    window.addEventListener("summon-hat", onSummon as EventListener);
    return () => window.removeEventListener("summon-hat", onSummon as EventListener);
  }, []);

  if (!flying) return null;

  return (
    <div
      key={flightId.current}
      className="pointer-events-none fixed inset-0 z-[9998] flex items-center justify-center"
      aria-hidden
      style={{ perspective: 1400, perspectiveOrigin: "50% 50%" }}
    >
      {/* Radial vignette darkening as the hat descends — like theater lights dimming */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.0) 20%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.85) 100%)",
          animation: "hat-vignette 5.5s ease-in-out forwards",
        }}
      />

      {/* Golden magic embers falling around the hat */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${35 + Math.random() * 30}%`,
              top: `${20 + Math.random() * 40}%`,
              width: 3,
              height: 3,
              borderRadius: "50%",
              background: "#f4c987",
              boxShadow: "0 0 10px #f4c987, 0 0 20px #b8956f",
              animation: `hat-ember 3s ease-out ${i * 0.18}s infinite`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* The hat sits in viewport center; keyframes carry it through a drop-hover-lift arc */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          transformStyle: "preserve-3d",
          animation: "hat-arc 5.5s cubic-bezier(0.34, 0.05, 0.4, 1) forwards",
          filter:
            "drop-shadow(0 30px 50px rgba(0,0,0,0.9)) drop-shadow(0 0 40px rgba(212, 165, 116, 0.5))",
        }}
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            animation: "hat-depth 5.5s ease-in-out forwards",
          }}
        >
          <FlyingBigHat />
        </div>
      </div>

      <style>{`
        @keyframes hat-arc {
          0% {
            transform: translate(-50%, -50%) translate(0, -80vh) rotate(-25deg);
            opacity: 0;
          }
          12% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(0, -30vh) rotate(-15deg);
          }
          32% {
            transform: translate(-50%, -50%) translate(0, 0) rotate(-8deg);
          }
          50% {
            transform: translate(-50%, -50%) translate(0, 0) rotate(6deg);
          }
          70% {
            transform: translate(-50%, -50%) translate(0, 5vh) rotate(-4deg);
          }
          88% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(0, 40vh) rotate(15deg);
          }
          100% {
            transform: translate(-50%, -50%) translate(0, 80vh) rotate(25deg);
            opacity: 0;
          }
        }
        @keyframes hat-depth {
          0% {
            transform: translateZ(-500px) scale(0.35);
            filter: blur(4px);
          }
          25% {
            transform: translateZ(0px) scale(1);
            filter: blur(0px);
          }
          55% {
            transform: translateZ(200px) scale(1.35);
            filter: blur(0px);
          }
          80% {
            transform: translateZ(50px) scale(1.05);
            filter: blur(0px);
          }
          100% {
            transform: translateZ(-400px) scale(0.4);
            filter: blur(3px);
          }
        }
        @keyframes hat-vignette {
          0%, 100% { opacity: 0; }
          40%, 60% { opacity: 1; }
        }
        @keyframes hat-ember {
          0% { opacity: 0; transform: translateY(0) scale(0.5); }
          20% { opacity: 1; }
          100% { opacity: 0; transform: translateY(60px) scale(1.2); }
        }
        @keyframes hat-mouth-move {
          0%, 100% {
            d: path("M 78 165 Q 110 170 142 165 Q 110 168 78 165 Z");
          }
          40%, 60% {
            d: path("M 78 165 Q 90 178 110 180 Q 130 178 142 165 Q 130 172 110 173 Q 90 172 78 165 Z");
          }
        }
      `}</style>
    </div>
  );
}

function FlyingBigHat() {
  return (
    <svg width="340" height="370" viewBox="0 0 220 240">
      <defs>
        <linearGradient id="dh-body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5c4028" />
          <stop offset="35%" stopColor="#4a3220" />
          <stop offset="65%" stopColor="#3a2618" />
          <stop offset="100%" stopColor="#2a1a10" />
        </linearGradient>
        <linearGradient id="dh-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2a1a10" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id="dh-brim" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#5a3d24" />
          <stop offset="70%" stopColor="#3a2618" />
          <stop offset="100%" stopColor="#1a0f08" />
        </radialGradient>
        <linearGradient id="dh-mouth" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a0800" />
          <stop offset="50%" stopColor="#000" />
          <stop offset="100%" stopColor="#2a0a00" />
        </linearGradient>
      </defs>

      {/* Base shadow puddle */}
      <ellipse cx="110" cy="228" rx="80" ry="6" fill="#000" opacity="0.6" />

      {/* Hat body */}
      <path
        d="M 110 15
           C 118 30, 128 55, 135 85
           C 142 115, 155 155, 175 185
           C 165 195, 145 200, 110 200
           C 75 200, 55 195, 45 185
           C 65 155, 78 115, 85 85
           C 92 55, 102 30, 110 15 Z"
        fill="url(#dh-body)"
        stroke="#1a0f08"
        strokeWidth="1"
      />

      {/* Tip fold */}
      <path
        d="M 110 15
           C 115 28, 122 48, 128 75
           C 132 88, 128 92, 118 88
           C 114 78, 111 55, 110 30 Z"
        fill="url(#dh-shadow)"
        opacity="0.6"
      />

      {/* Vertical creases */}
      <path d="M 95 60 Q 90 110 70 175" stroke="#1a0f08" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M 125 55 Q 135 110 155 180" stroke="#1a0f08" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M 110 40 Q 108 110 105 195" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Patches */}
      <path d="M 65 165 L 82 168 L 80 178 L 63 175 Z" fill="#3a2618" stroke="#1a0f08" strokeWidth="0.5" opacity="0.9" />
      <path d="M 63 168 L 82 175" stroke="#8b6f47" strokeWidth="0.4" strokeDasharray="1.5,1.5" opacity="0.6" />
      <path d="M 140 130 L 155 128 L 156 140 L 141 142 Z" fill="#3a2618" stroke="#1a0f08" strokeWidth="0.5" opacity="0.8" />
      <path d="M 140 130 L 156 140" stroke="#8b6f47" strokeWidth="0.4" strokeDasharray="1.5,1.5" opacity="0.6" />

      {/* Left highlight */}
      <path d="M 90 40 C 88 80, 82 130, 68 180" stroke="#7a5a3a" strokeWidth="2" fill="none" opacity="0.35" strokeLinecap="round" />

      {/* Left eye */}
      <path d="M 78 128 Q 88 122 98 130" stroke="#0a0503" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 80 130 Q 88 126 96 132" stroke="#1a0f08" strokeWidth="1.2" fill="none" opacity="0.7" />
      <ellipse cx="87" cy="128" rx="0.8" ry="0.8" fill="#d4a574" opacity="0.9" />

      {/* Right eye */}
      <path d="M 122 128 Q 132 122 142 130" stroke="#0a0503" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 124 130 Q 132 126 140 132" stroke="#1a0f08" strokeWidth="1.2" fill="none" opacity="0.7" />
      <ellipse cx="133" cy="128" rx="0.8" ry="0.8" fill="#d4a574" opacity="0.9" />

      {/* Brow */}
      <path d="M 72 122 Q 110 118 148 122" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Mouth — animated open/close as it "sorts" */}
      <path
        style={{ animation: "hat-mouth-move 1.6s ease-in-out infinite" }}
        d="M 78 165 Q 110 170 142 165 Q 110 168 78 165 Z"
        fill="url(#dh-mouth)"
        stroke="#0a0503"
        strokeWidth="1.2"
      />

      {/* Brim */}
      <ellipse cx="110" cy="200" rx="88" ry="14" fill="url(#dh-brim)" />
      <ellipse cx="110" cy="198" rx="88" ry="6" fill="#1a0f08" opacity="0.5" />
      <path d="M 25 200 Q 110 218 195 200" stroke="#5a3d24" strokeWidth="1" fill="none" opacity="0.4" />

      {/* Tip curl */}
      <circle cx="110" cy="15" r="3" fill="#3a2618" stroke="#1a0f08" strokeWidth="0.5" />
    </svg>
  );
}
