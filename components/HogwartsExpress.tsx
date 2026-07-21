"use client";

import { useEffect, useState } from "react";

type Puff = { id: number; life: number; drift: number };

export default function HogwartsExpress() {
  const [puffs, setPuffs] = useState<Puff[]>([]);

  // Steam puffs from the smokestack — emitted continuously.
  useEffect(() => {
    let id = 0;
    const emit = setInterval(() => {
      const puff: Puff = {
        id: id++,
        life: Date.now(),
        drift: (Math.random() - 0.5) * 30,
      };
      setPuffs((prev) => [...prev.slice(-14), puff]);
    }, 280);
    const cleanup = setInterval(() => {
      const now = Date.now();
      setPuffs((prev) => prev.filter((p) => now - p.life < 3000));
    }, 500);
    return () => {
      clearInterval(emit);
      clearInterval(cleanup);
    };
  }, []);

  return (
    <div className="relative w-full h-32 overflow-hidden mb-8" aria-hidden>
      {/* Tracks */}
      <div className="absolute bottom-2 left-0 right-0 h-6">
        {/* Rails */}
        <div
          className="absolute left-0 right-0"
          style={{ bottom: 3, height: 2, background: "linear-gradient(90deg, transparent, #6b5a45 8%, #b8956f 50%, #6b5a45 92%, transparent)", opacity: 0.6 }}
        />
        <div
          className="absolute left-0 right-0"
          style={{ bottom: 0, height: 2, background: "linear-gradient(90deg, transparent, #6b5a45 8%, #b8956f 50%, #6b5a45 92%, transparent)", opacity: 0.6 }}
        />
        {/* Sleepers */}
        <div className="absolute inset-0 flex justify-around items-end">
          {Array.from({ length: 32 }).map((_, i) => (
            <div key={i} style={{ width: 8, height: 6, background: "#3a2818", opacity: 0.5, borderRadius: 1 }} />
          ))}
        </div>
      </div>

      {/* Train — moving container (first) */}
      <div
        className="absolute bottom-3"
        style={{
          animation: "hogwarts-chug 14s linear infinite",
          left: 0,
        }}
      >
        {/* Steam puffs anchored to smokestack position (relative to train wrapper) */}
        <div className="absolute" style={{ left: 148, top: -8, width: 40, height: 60, pointerEvents: "none" }}>
          {puffs.map((p) => {
            const age = (Date.now() - p.life) / 3000;
            const size = 12 + age * 30;
            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: p.drift,
                  top: -age * 60,
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(230,230,240,0.85) 0%, rgba(200,200,215,0.4) 60%, transparent 100%)",
                  opacity: 1 - age,
                  filter: "blur(2px)",
                }}
              />
            );
          })}
        </div>

        <TrainSvg />
      </div>

      {/* Second train — offset half a cycle so one is always visible */}
      <div
        className="absolute bottom-3"
        style={{
          animation: "hogwarts-chug 14s linear infinite",
          animationDelay: "-7s",
          left: 0,
        }}
      >
        <TrainSvg />
      </div>

      <style>{`
        @keyframes hogwarts-chug {
          0% { transform: translateX(-270px); }
          100% { transform: translateX(calc(100vw + 10px)); }
        }
        @keyframes wheel-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes chug-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1px); }
        }
      `}</style>
    </div>
  );
}

function TrainSvg() {
  // Hogwarts Express — crimson red steam locomotive, viewed from side.
  const red = "#8b1a1a";
  const redDark = "#5a0f0f";
  const gold = "#b8956f";
  const black = "#0f0a06";

  return (
    <svg
      width="260"
      height="90"
      viewBox="0 0 260 90"
      style={{
        animation: "chug-bob 0.4s ease-in-out infinite",
        filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.6))",
      }}
    >
      {/* === COAL TENDER (behind the engine) === */}
      <g>
        <rect x="10" y="45" width="60" height="30" fill={red} rx="1" />
        <rect x="10" y="45" width="60" height="4" fill={gold} opacity="0.6" />
        <rect x="14" y="52" width="52" height="18" fill={redDark} rx="1" />
        {/* Coal pile */}
        <path d="M 18 52 Q 28 46, 40 52 Q 52 47, 62 52 L 62 55 L 18 55 Z" fill="#1a0f08" />
      </g>

      {/* Coupling */}
      <rect x="68" y="63" width="8" height="4" fill="#3a2818" />

      {/* === LOCOMOTIVE === */}
      {/* Cab (rear) */}
      <g>
        <rect x="76" y="30" width="46" height="45" fill={red} rx="2" />
        {/* Cab roof overhang */}
        <rect x="72" y="28" width="54" height="5" fill={redDark} rx="1" />
        {/* Cab window */}
        <rect x="84" y="40" width="14" height="14" fill="#1a2838" rx="1" />
        <rect x="84" y="40" width="14" height="14" fill="url(#window-shine)" opacity="0.4" rx="1" />
        {/* Cab door frame */}
        <rect x="104" y="40" width="14" height="30" fill={redDark} rx="1" />
        <rect x="106" y="42" width="10" height="16" fill="#1a2838" rx="1" />
        {/* Gold trim line */}
        <rect x="76" y="70" width="46" height="2" fill={gold} opacity="0.7" />
      </g>

      {/* Boiler (main cylindrical body) */}
      <g>
        <rect x="118" y="38" width="90" height="38" fill={red} rx="2" />
        {/* Boiler bands */}
        <rect x="118" y="42" width="90" height="1.5" fill={gold} opacity="0.6" />
        <rect x="118" y="56" width="90" height="1.5" fill={gold} opacity="0.6" />
        <rect x="118" y="70" width="90" height="1.5" fill={gold} opacity="0.6" />
        {/* Boiler front cap */}
        <circle cx="208" cy="57" r="19" fill={redDark} />
        <circle cx="208" cy="57" r="15" fill={red} />
        {/* Headlamp */}
        <circle cx="220" cy="57" r="5" fill="#f4d9a8" />
        <circle cx="220" cy="57" r="3" fill="#fff2c4" />
        <circle cx="220" cy="57" r="8" fill="#f4d9a8" opacity="0.25" />
        {/* Number plate */}
        <circle cx="208" cy="57" r="7" fill={gold} />
        <text x="208" y="60" textAnchor="middle" fill={black} fontSize="7" fontWeight="bold" fontFamily="Georgia">
          5972
        </text>
      </g>

      {/* Steam dome + smokestack */}
      <g>
        {/* Steam dome */}
        <rect x="132" y="30" width="14" height="10" fill={gold} rx="2" />
        <ellipse cx="139" cy="30" rx="7" ry="3" fill={gold} />
        {/* Smokestack */}
        <rect x="160" y="20" width="16" height="22" fill={black} rx="1" />
        <ellipse cx="168" cy="20" rx="10" ry="3.5" fill={black} />
        <ellipse cx="168" cy="20" rx="7" ry="2" fill="#3a2818" />
        {/* Whistle */}
        <rect x="152" y="28" width="4" height="10" fill={gold} rx="1" />
      </g>

      {/* Cowcatcher (front pilot) */}
      <g>
        <path d="M 224 70 L 240 78 L 226 80 L 218 78 Z" fill={black} />
        <path d="M 225 72 L 236 78" stroke={gold} strokeWidth="0.5" opacity="0.5" />
        <path d="M 225 74 L 234 79" stroke={gold} strokeWidth="0.5" opacity="0.5" />
      </g>

      {/* === WHEELS === */}
      {/* Tender wheels (small) */}
      <g>
        <circle cx="22" cy="80" r="6" fill={black} />
        <circle cx="22" cy="80" r="3" fill="#3a2818" style={{ transformOrigin: "22px 80px", animation: "wheel-spin 0.3s linear infinite" }} />
        <circle cx="58" cy="80" r="6" fill={black} />
        <circle cx="58" cy="80" r="3" fill="#3a2818" style={{ transformOrigin: "58px 80px", animation: "wheel-spin 0.3s linear infinite" }} />
      </g>

      {/* Cab wheel (medium) */}
      <g>
        <circle cx="98" cy="80" r="7" fill={black} />
        <circle cx="98" cy="80" r="5" fill="#3a2818" style={{ transformOrigin: "98px 80px", animation: "wheel-spin 0.25s linear infinite" }} />
        <line x1="98" y1="75" x2="98" y2="85" stroke={gold} strokeWidth="1" style={{ transformOrigin: "98px 80px", animation: "wheel-spin 0.25s linear infinite" }} />
      </g>

      {/* Big driving wheels */}
      <g>
        <circle cx="140" cy="78" r="10" fill={black} />
        <circle cx="140" cy="78" r="7" fill="#3a2818" style={{ transformOrigin: "140px 78px", animation: "wheel-spin 0.22s linear infinite" }} />
        <line x1="140" y1="71" x2="140" y2="85" stroke={gold} strokeWidth="1.2" style={{ transformOrigin: "140px 78px", animation: "wheel-spin 0.22s linear infinite" }} />

        <circle cx="175" cy="78" r="10" fill={black} />
        <circle cx="175" cy="78" r="7" fill="#3a2818" style={{ transformOrigin: "175px 78px", animation: "wheel-spin 0.22s linear infinite" }} />
        <line x1="175" y1="71" x2="175" y2="85" stroke={gold} strokeWidth="1.2" style={{ transformOrigin: "175px 78px", animation: "wheel-spin 0.22s linear infinite" }} />

        <circle cx="210" cy="78" r="10" fill={black} />
        <circle cx="210" cy="78" r="7" fill="#3a2818" style={{ transformOrigin: "210px 78px", animation: "wheel-spin 0.22s linear infinite" }} />
        <line x1="210" y1="71" x2="210" y2="85" stroke={gold} strokeWidth="1.2" style={{ transformOrigin: "210px 78px", animation: "wheel-spin 0.22s linear infinite" }} />

        {/* Connecting rod */}
        <rect x="138" y="77" width="74" height="2" fill={gold} opacity="0.8" />
      </g>

      <defs>
        <linearGradient id="window-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
