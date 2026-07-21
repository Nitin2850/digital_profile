"use client";

import { useEffect, useState } from "react";

type Star = { x: number; y: number; r: number; delay: number; dur: number };
type Shooting = { top: number; left: number; delay: number };

export default function HogwartsBackdrop() {
  const [stars, setStars] = useState<Star[]>([]);
  const [shootingStars, setShootingStars] = useState<Shooting[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 90 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 65,
        r: 0.4 + Math.random() * 1.4,
        delay: Math.random() * 6,
        dur: 2 + Math.random() * 4,
      }))
    );
    setShootingStars(
      Array.from({ length: 6 }, (_, i) => ({
        top: 5 + i * 8,
        left: 10 + i * 12,
        delay: i * 1.5 + Math.random() * 2,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {/* Deep night sky base — near black with faint warmth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6, 5, 8, 0.9) 0%, rgba(10, 8, 10, 0.85) 50%, rgba(14, 10, 8, 0.75) 100%)",
        }}
      />

      {/* Star field */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {stars.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.15}
            fill="#fff8dc"
            opacity="0.85"
          >
            <animate
              attributeName="opacity"
              values="0.2;1;0.2"
              dur={`${s.dur}s`}
              begin={`${s.delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>

      {/* Shooting stars */}
      {shootingStars.map((s, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: 180,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, rgba(255,245,210,1), rgba(255,220,150,0.9), transparent)",
            transform: "rotate(-25deg)",
            opacity: 0,
            animation: `shooting-star 6s ease-out ${s.delay}s infinite`,
            filter: "drop-shadow(0 0 8px rgba(255,240,200,0.9)) drop-shadow(0 0 16px rgba(184,149,111,0.5))",
          }}
        />
      ))}

      {/* Moon — top right, warm glow */}
      <div
        className="absolute"
        style={{
          top: "6%",
          right: "8%",
          width: 95,
          height: 95,
        }}
      >
        {/* Outer halo */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(244,217,168,0.35) 0%, rgba(184,149,111,0.12) 40%, transparent 70%)",
            transform: "scale(2.2)",
            animation: "moon-pulse 5s ease-in-out infinite",
          }}
        />
        {/* Moon body */}
        <div
          className="absolute inset-0"
          style={{
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 35% 35%, #fff4d4 0%, #f4d9a8 45%, #c9a875 85%, #8b6b48 100%)",
            boxShadow:
              "0 0 60px rgba(244,217,168,0.5), 0 0 120px rgba(244,217,168,0.25), inset -8px -8px 25px rgba(80,55,30,0.4)",
          }}
        />
        {/* Craters */}
        <div
          className="absolute rounded-full"
          style={{ top: "28%", left: "30%", width: 12, height: 12, background: "rgba(140,105,70,0.4)" }}
        />
        <div
          className="absolute rounded-full"
          style={{ top: "55%", left: "55%", width: 8, height: 8, background: "rgba(140,105,70,0.35)" }}
        />
        <div
          className="absolute rounded-full"
          style={{ top: "45%", left: "22%", width: 6, height: 6, background: "rgba(140,105,70,0.3)" }}
        />
      </div>

      {/* Drifting clouds — misty pale, not purple */}
      {[
        { top: "8%", size: 380, dur: 60, delay: 0, opacity: 0.5 },
        { top: "22%", size: 260, dur: 45, delay: -20, opacity: 0.4 },
        { top: "35%", size: 440, dur: 75, delay: -40, opacity: 0.35 },
        { top: "15%", size: 220, dur: 38, delay: -10, opacity: 0.45 },
      ].map((c, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: c.top,
            left: 0,
            width: c.size,
            height: c.size * 0.35,
            opacity: c.opacity,
            animation: `cloud-drift ${c.dur}s linear ${c.delay}s infinite`,
            filter: "blur(8px)",
          }}
        >
          <div
            className="w-full h-full"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(70,65,60,0.75) 0%, rgba(45,40,38,0.5) 45%, rgba(25,22,20,0.25) 75%, transparent 100%)",
              borderRadius: "50%",
            }}
          />
        </div>
      ))}

      {/* Warm ambient glow behind castle — like distant torchlight from the courtyard */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "40%",
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(244,217,168,0.18) 0%, rgba(184,149,111,0.08) 30%, transparent 65%)",
        }}
      />
      <svg
        className="absolute bottom-0 left-0 w-full"
        style={{ height: "42%", filter: "drop-shadow(0 -6px 30px rgba(244,217,168,0.15))" }}
        viewBox="0 0 1200 380"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="castle-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14100c" />
            <stop offset="55%" stopColor="#0a0806" />
            <stop offset="100%" stopColor="#020202" />
          </linearGradient>
          <linearGradient id="cliff-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#100e0b" />
            <stop offset="100%" stopColor="#030302" />
          </linearGradient>
          <linearGradient id="mountain-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141210" />
            <stop offset="100%" stopColor="#050403" />
          </linearGradient>
          <radialGradient id="window-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#ffd88a" stopOpacity="1" />
            <stop offset="70%" stopColor="#b8956f" stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="lake-glow" cx="0.5" cy="0" r="1">
            <stop offset="0%" stopColor="rgba(184,149,111,0.22)" />
            <stop offset="60%" stopColor="rgba(184,149,111,0.05)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Distant misty mountains */}
        <path
          d="M 0 380 L 0 220 L 140 140 L 260 190 L 380 130 L 520 175 L 680 110 L 820 165 L 960 125 L 1120 175 L 1200 145 L 1200 380 Z"
          fill="url(#mountain-grad)"
          opacity="0.85"
        />
        <path
          d="M 0 220 L 140 140 L 260 190 L 380 130 L 520 175 L 680 110 L 820 165 L 960 125 L 1120 175 L 1200 145"
          stroke="rgba(184,149,111,0.28)"
          strokeWidth="1"
          fill="none"
        />

        {/* Lake reflection glow */}
        <ellipse cx="600" cy="380" rx="500" ry="60" fill="url(#lake-glow)" />

        {/* === HOGWARTS CASTLE (composed of layered pieces) === */}
        <g fill="url(#castle-grad)">
          {/* Left cliff base */}
          <path
            d="M 0 380 L 0 330 L 20 310 L 55 320 L 85 300 L 130 315 L 170 295 L 220 305 L 260 285 L 320 295 L 320 380 Z"
            fill="url(#cliff-grad)"
          />

          {/* === Left outbuildings === */}
          {/* Small conical tower */}
          <rect x="60" y="240" width="34" height="70" />
          <polygon points="55,240 99,240 77,180" />
          <rect x="72" y="175" width="10" height="10" />
          {/* battlement flag */}
          <polygon points="77,178 90,181 77,185" fill="#8b1a1a" opacity="0.7" />

          {/* Rectangular hall with peaked roof */}
          <rect x="115" y="260" width="90" height="50" />
          <polygon points="110,260 210,260 160,215" />

          {/* Tower */}
          <rect x="220" y="230" width="40" height="80" />
          {/* Crenellations */}
          <rect x="220" y="225" width="7" height="8" />
          <rect x="232" y="225" width="7" height="8" />
          <rect x="244" y="225" width="7" height="8" />
          <rect x="253" y="225" width="7" height="8" />
          <polygon points="215,225 265,225 240,165" />
          <rect x="235" y="160" width="10" height="10" />

          {/* === Central massif with Great Hall === */}
          {/* Base */}
          <rect x="300" y="260" width="280" height="80" />
          {/* Great Hall (gothic peaked roof) */}
          <rect x="340" y="200" width="180" height="65" />
          <polygon points="335,200 525,200 430,140" />
          {/* Ridge line detail */}
          <rect x="428" y="130" width="4" height="15" fill="#04060c" />

          {/* Left side tower on central massif */}
          <rect x="305" y="180" width="34" height="85" />
          <rect x="305" y="176" width="8" height="8" />
          <rect x="318" y="176" width="8" height="8" />
          <rect x="331" y="176" width="8" height="8" />
          <polygon points="300,176 344,176 322,115" />

          {/* Right side tower on central massif */}
          <rect x="540" y="185" width="36" height="80" />
          <rect x="540" y="180" width="8" height="8" />
          <rect x="553" y="180" width="8" height="8" />
          <rect x="566" y="180" width="8" height="8" />
          <polygon points="535,180 581,180 558,120" />

          {/* === ASTRONOMY TOWER (tall central signature spire) === */}
          <rect x="590" y="245" width="70" height="95" />
          {/* Middle section */}
          <rect x="602" y="160" width="46" height="90" />
          <rect x="602" y="155" width="8" height="7" />
          <rect x="615" y="155" width="8" height="7" />
          <rect x="628" y="155" width="8" height="7" />
          <rect x="640" y="155" width="8" height="7" />
          {/* Upper turret */}
          <rect x="610" y="105" width="30" height="55" />
          {/* Long conical spire */}
          <polygon points="602,110 648,110 625,20" />
          {/* Spire tip cross */}
          <rect x="623" y="12" width="4" height="14" fill="#04060c" />
          <rect x="619" y="16" width="12" height="3" fill="#04060c" />
          {/* Window in astronomy tower */}
          <rect x="617" y="120" width="16" height="22" fill="#04060c" />

          {/* === Right side castle === */}
          <rect x="660" y="270" width="240" height="70" />
          {/* Tower cluster */}
          <rect x="680" y="220" width="38" height="55" />
          <rect x="680" y="215" width="8" height="8" />
          <rect x="693" y="215" width="8" height="8" />
          <rect x="706" y="215" width="8" height="8" />
          <polygon points="675,215 723,215 699,158" />

          {/* Tall thin tower */}
          <rect x="740" y="180" width="30" height="95" />
          <polygon points="735,180 775,180 755,120" />
          <rect x="750" y="115" width="10" height="10" />

          {/* Peaked hall */}
          <rect x="785" y="225" width="70" height="50" />
          <polygon points="780,225 860,225 820,175" />

          {/* Small tower */}
          <rect x="865" y="235" width="30" height="40" />
          <polygon points="860,235 900,235 880,195" />

          {/* === Right outbuildings + far right tower === */}
          <rect x="920" y="280" width="90" height="60" />
          <polygon points="915,280 1015,280 965,235" />

          <rect x="1030" y="245" width="32" height="65" />
          <polygon points="1025,245 1067,245 1046,190" />

          {/* Right rocky slope */}
          <path
            d="M 1080 380 L 1080 320 L 1110 310 L 1145 320 L 1170 300 L 1200 310 L 1200 380 Z"
            fill="url(#cliff-grad)"
          />
        </g>

        {/* Castle rim-light (moonlit edge) */}
        <g stroke="rgba(184,149,111,0.55)" strokeWidth="1" fill="none">
          {/* Astronomy tower spire */}
          <polyline points="602,110 625,20 648,110" />
          {/* Great Hall roof */}
          <polyline points="335,200 430,140 525,200" />
          {/* Left tower spire */}
          <polyline points="215,225 240,165 265,225" />
          {/* Central massif left tower spire */}
          <polyline points="300,176 322,115 344,176" />
          <polyline points="535,180 558,120 581,180" />
          <polyline points="675,215 699,158 723,215" />
          <polyline points="735,180 755,120 775,180" />
        </g>

        {/* Warm castle windows — glowing dots (matching new architecture) */}
        {[
          // Left outbuildings
          { x: 75, y: 275, r: 2 },
          { x: 75, y: 292, r: 2 },
          { x: 140, y: 280, r: 2 },
          { x: 165, y: 280, r: 2 },
          { x: 190, y: 285, r: 2 },
          { x: 235, y: 260, r: 2 },
          { x: 245, y: 280, r: 2 },
          // Great Hall central
          { x: 360, y: 240, r: 2.5 },
          { x: 385, y: 240, r: 2.5 },
          { x: 410, y: 240, r: 2.5 },
          { x: 435, y: 240, r: 2.5 },
          { x: 460, y: 240, r: 2.5 },
          { x: 485, y: 240, r: 2.5 },
          { x: 510, y: 240, r: 2.5 },
          // Central base
          { x: 340, y: 290, r: 2 },
          { x: 380, y: 290, r: 2 },
          { x: 430, y: 290, r: 2.5 },
          { x: 480, y: 290, r: 2 },
          { x: 530, y: 290, r: 2 },
          { x: 570, y: 290, r: 2 },
          // Central towers
          { x: 320, y: 210, r: 2 },
          { x: 555, y: 215, r: 2 },
          // Astronomy tower windows
          { x: 625, y: 125, r: 3.5 },
          { x: 625, y: 180, r: 2.5 },
          { x: 625, y: 200, r: 2.5 },
          { x: 625, y: 220, r: 2.5 },
          { x: 615, y: 290, r: 2.5 },
          { x: 635, y: 290, r: 2.5 },
          // Right buildings
          { x: 699, y: 240, r: 2.5 },
          { x: 755, y: 200, r: 2.5 },
          { x: 755, y: 230, r: 2 },
          { x: 800, y: 245, r: 2 },
          { x: 820, y: 245, r: 2 },
          { x: 840, y: 245, r: 2 },
          { x: 700, y: 300, r: 2 },
          { x: 750, y: 300, r: 2 },
          { x: 820, y: 300, r: 2 },
          { x: 880, y: 250, r: 2 },
          { x: 940, y: 300, r: 2 },
          { x: 970, y: 300, r: 2 },
          { x: 1000, y: 300, r: 2 },
          { x: 1046, y: 270, r: 2.5 },
        ].map((w, i) => (
          <circle key={i} cx={w.x} cy={w.y} r={w.r} fill="#ffd88a" opacity="0.9">
            <animate
              attributeName="opacity"
              values="0.5;1;0.5"
              dur={`${3 + (i % 4)}s`}
              begin={`${(i * 0.3) % 4}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* Halo glow around signature bright windows */}
        {[
          { x: 625, y: 125, r: 14 },
          { x: 430, y: 240, r: 12 },
          { x: 699, y: 240, r: 10 },
          { x: 240, y: 200, r: 10 },
        ].map((h, i) => (
          <circle key={`h-${i}`} cx={h.x} cy={h.y} r={h.r} fill="url(#window-glow)" opacity="0.7" />
        ))}
      </svg>

      <style>{`
        @keyframes moon-pulse {
          0%, 100% { opacity: 0.9; transform: scale(2.2); }
          50% { opacity: 1; transform: scale(2.35); }
        }
        @keyframes cloud-drift {
          from { transform: translateX(-30%); }
          to { transform: translateX(130vw); }
        }
        @keyframes shooting-star {
          0%, 100% { opacity: 0; transform: rotate(-25deg) translateX(0); }
          2% { opacity: 1; }
          8% { opacity: 0; transform: rotate(-25deg) translateX(400px); }
        }
      `}</style>
    </div>
  );
}
