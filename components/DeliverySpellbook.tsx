"use client";

import { useEffect, useRef, useState } from "react";

export default function DeliverySpellbook() {
  const [flying, setFlying] = useState(false);
  const flightId = useRef(0);

  useEffect(() => {
    const onSummon = (e: Event) => {
      const detail = (e as CustomEvent).detail as { targetId: string };
      const target = document.getElementById(detail.targetId);
      if (!target) return;

      flightId.current += 1;
      setFlying(true);

      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 2600);

      setTimeout(() => setFlying(false), 5500);
    };

    window.addEventListener("summon-spellbook", onSummon as EventListener);
    return () => window.removeEventListener("summon-spellbook", onSummon as EventListener);
  }, []);

  if (!flying) return null;

  return (
    <div
      key={flightId.current}
      className="pointer-events-none fixed inset-0 z-[9998] flex items-center justify-center"
      aria-hidden
      style={{ perspective: 1400, perspectiveOrigin: "50% 50%" }}
    >
      {/* Dark vignette while book is open */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.0) 15%, rgba(0,0,0,0.55) 65%, rgba(0,0,0,0.9) 100%)",
          animation: "book-vignette 5.5s ease-in-out forwards",
        }}
      />

      {/* Rising golden rune sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${20 + Math.random() * 60}%`,
              top: `${30 + Math.random() * 40}%`,
              width: 2 + Math.random() * 3,
              height: 2 + Math.random() * 3,
              borderRadius: "50%",
              background: "#f4c987",
              boxShadow: "0 0 8px #f4c987, 0 0 16px #b8956f",
              animation: `book-rune 2.6s ease-out ${1.4 + i * 0.12}s infinite`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* The spellbook — flies in, opens, closes, flies out */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          transformStyle: "preserve-3d",
          animation: "book-arc 5.5s cubic-bezier(0.34, 0.05, 0.4, 1) forwards",
          filter:
            "drop-shadow(0 30px 50px rgba(0,0,0,0.9)) drop-shadow(0 0 40px rgba(212, 165, 116, 0.4))",
        }}
      >
        <FlyingSpellbook />
      </div>

      <style>{`
        @keyframes book-arc {
          0% {
            transform: translate(-50%, -50%) translate(-60vw, -40vh) rotate(-540deg) scale(0.3);
            opacity: 0;
          }
          15% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(-20vw, -10vh) rotate(-180deg) scale(0.8);
          }
          30% {
            transform: translate(-50%, -50%) translate(0, 0) rotate(0deg) scale(1.15);
          }
          32%, 70% {
            transform: translate(-50%, -50%) translate(0, 0) rotate(0deg) scale(1.15);
          }
          85% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(20vw, 20vh) rotate(180deg) scale(0.7);
          }
          100% {
            transform: translate(-50%, -50%) translate(60vw, 45vh) rotate(360deg) scale(0.25);
            opacity: 0;
          }
        }
        @keyframes book-vignette {
          0%, 100% { opacity: 0; }
          35%, 65% { opacity: 1; }
        }
        @keyframes book-cover-open {
          0%, 100% { transform: rotateY(0deg); }
          30%, 70% { transform: rotateY(-160deg); }
        }
        @keyframes book-page-flip {
          0%, 100% { transform: rotateY(0deg); opacity: 0; }
          38% { opacity: 1; transform: rotateY(-20deg); }
          50% { transform: rotateY(-90deg); }
          62% { opacity: 1; transform: rotateY(-160deg); }
          70% { opacity: 0; transform: rotateY(-160deg); }
        }
        @keyframes book-glow-reveal {
          0%, 100% { opacity: 0; }
          40%, 62% { opacity: 1; }
        }
        @keyframes book-rune {
          0% { opacity: 0; transform: translateY(20px) scale(0.4); }
          25% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-80px) scale(1.2); }
        }
      `}</style>
    </div>
  );
}

function FlyingSpellbook() {
  return (
    <div
      style={{
        width: 360,
        height: 260,
        position: "relative",
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
    >
      {/* Left half of book (static back cover) */}
      <svg
        width="360"
        height="260"
        viewBox="0 0 360 260"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="sb-leather" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5a3d24" />
            <stop offset="50%" stopColor="#3a2618" />
            <stop offset="100%" stopColor="#1a0f08" />
          </linearGradient>
          <linearGradient id="sb-page" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e8d4a8" />
            <stop offset="50%" stopColor="#d4b783" />
            <stop offset="100%" stopColor="#a8845a" />
          </linearGradient>
          <linearGradient id="sb-page-inner" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f4e4c1" />
            <stop offset="100%" stopColor="#c9a875" />
          </linearGradient>
          <radialGradient id="sb-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f4c987" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#b8956f" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#b8956f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Pages stack (visible when open) */}
        <rect x="20" y="30" width="320" height="200" rx="2" fill="url(#sb-page)" opacity="0.95" />
        <rect x="24" y="34" width="312" height="192" fill="url(#sb-page-inner)" opacity="0.8" />

        {/* Spine (center) */}
        <rect x="176" y="26" width="8" height="208" fill="#1a0f08" />
        <rect x="178" y="26" width="4" height="208" fill="#3a2618" />

        {/* Right-page content revealed when book is open */}
        <g style={{ animation: "book-glow-reveal 5.5s ease-in-out forwards", opacity: 0 }}>
          {/* Glow behind text */}
          <ellipse cx="260" cy="130" rx="80" ry="70" fill="url(#sb-glow)" />

          {/* Chapter heading */}
          <text
            x="260"
            y="70"
            textAnchor="middle"
            fill="#3a2618"
            fontFamily="Georgia, serif"
            fontSize="14"
            fontStyle="italic"
            fontWeight="bold"
          >
            ~ Chapter II ~
          </text>
          <line x1="215" y1="80" x2="305" y2="80" stroke="#8b6f47" strokeWidth="0.8" />

          {/* Spell names glowing */}
          {["Python", "TypeScript", "Azure OpenAI", "LangChain", "Docker", "React"].map((spell, i) => (
            <text
              key={spell}
              x="260"
              y={105 + i * 20}
              textAnchor="middle"
              fill="#3a2618"
              fontFamily="Georgia, serif"
              fontSize="12"
              fontStyle="italic"
              style={{
                filter: "drop-shadow(0 0 4px rgba(212, 165, 116, 0.8))",
              }}
            >
              ✦ {spell}
            </text>
          ))}

          {/* Decorative rune */}
          <circle cx="260" cy="220" r="6" fill="none" stroke="#b8956f" strokeWidth="1" />
          <path
            d="M 254 220 L 266 220 M 260 214 L 260 226"
            stroke="#b8956f"
            strokeWidth="1"
          />
        </g>

        {/* Left-page content (small runes) */}
        <g style={{ animation: "book-glow-reveal 5.5s ease-in-out forwards", opacity: 0 }}>
          {[...Array(10)].map((_, i) => (
            <line
              key={i}
              x1="40"
              y1={50 + i * 15}
              x2="160"
              y2={50 + i * 15}
              stroke="#8b6f47"
              strokeWidth="0.6"
              opacity="0.7"
            />
          ))}
          <text
            x="100"
            y="215"
            textAnchor="middle"
            fill="#8b6f47"
            fontFamily="Georgia, serif"
            fontSize="9"
            fontStyle="italic"
          >
            — page ccxviii —
          </text>
        </g>

        {/* Flipping page (animated over the spine) */}
        <g
          style={{
            transformOrigin: "180px 130px",
            animation: "book-page-flip 5.5s ease-in-out forwards",
            opacity: 0,
          }}
        >
          <rect x="180" y="34" width="156" height="192" fill="url(#sb-page-inner)" />
          <rect x="182" y="36" width="152" height="188" fill="url(#sb-page)" opacity="0.4" />
        </g>

        {/* Left cover — closed state, swings open */}
        <g
          style={{
            transformOrigin: "180px 130px",
            animation: "book-cover-open 5.5s ease-in-out forwards",
            transformStyle: "preserve-3d",
          }}
        >
          <rect x="16" y="20" width="164" height="220" rx="3" fill="url(#sb-leather)" />
          {/* Cover embossing */}
          <rect x="26" y="30" width="144" height="200" fill="none" stroke="#8b6f47" strokeWidth="1" opacity="0.6" />
          <rect x="30" y="34" width="136" height="192" fill="none" stroke="#8b6f47" strokeWidth="0.5" opacity="0.4" />

          {/* Center emblem — pentacle/star */}
          <g transform="translate(98, 130)" fill="none" stroke="#b8956f" strokeWidth="1.5" opacity="0.85">
            <circle cx="0" cy="0" r="26" />
            <path d="M 0 -22 L 6 -7 L 22 -7 L 9 3 L 14 18 L 0 9 L -14 18 L -9 3 L -22 -7 L -6 -7 Z" />
          </g>

          {/* Title */}
          <text
            x="98"
            y="80"
            textAnchor="middle"
            fill="#b8956f"
            fontFamily="Georgia, serif"
            fontSize="11"
            fontStyle="italic"
            opacity="0.9"
          >
            Book of Spells
          </text>
          <text
            x="98"
            y="192"
            textAnchor="middle"
            fill="#b8956f"
            fontFamily="Georgia, serif"
            fontSize="9"
            fontStyle="italic"
            opacity="0.7"
          >
            and Incantations
          </text>

          {/* Corner metal caps */}
          <path d="M 18 22 L 32 22 L 32 26 L 22 26 L 22 36 L 18 36 Z" fill="#8b6f47" opacity="0.7" />
          <path d="M 178 22 L 164 22 L 164 26 L 174 26 L 174 36 L 178 36 Z" fill="#8b6f47" opacity="0.7" />
          <path d="M 18 238 L 32 238 L 32 234 L 22 234 L 22 224 L 18 224 Z" fill="#8b6f47" opacity="0.7" />
          <path d="M 178 238 L 164 238 L 164 234 L 174 234 L 174 224 L 178 224 Z" fill="#8b6f47" opacity="0.7" />
        </g>

        {/* Right cover (back, static) */}
        <rect x="180" y="20" width="164" height="220" rx="3" fill="url(#sb-leather)" opacity="0.98" />
        <rect x="190" y="30" width="144" height="200" fill="none" stroke="#8b6f47" strokeWidth="1" opacity="0.4" />
      </svg>
    </div>
  );
}
