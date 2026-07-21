"use client";

import { useEffect, useRef, useState } from "react";

export default function DeliverySnitch() {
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
      }, 3600);

      setTimeout(() => setFlying(false), 6800);
    };

    window.addEventListener("summon-snitch", onSummon as EventListener);
    return () => window.removeEventListener("summon-snitch", onSummon as EventListener);
  }, []);

  if (!flying) return null;

  return (
    <div
      key={flightId.current}
      className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden"
      aria-hidden
      style={{ perspective: 1200 }}
    >
      {/* Soft golden glow across viewport */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 55%)",
          animation: "snitch-glow-pulse 6.8s ease-in-out forwards",
        }}
      />

      {/* Snitch — hover-dart-hover flight, film-accurate cadence */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          animation: "snitch-flight 6.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) forwards",
          filter:
            "drop-shadow(0 0 18px rgba(244, 201, 135, 0.85)) drop-shadow(0 0 36px rgba(212, 165, 116, 0.5))",
        }}
      >
        <FlyingSnitch />
      </div>

      {/* Golden dust trail — sparser than before */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 2.5,
            height: 2.5,
            borderRadius: "50%",
            background: "#f4c987",
            boxShadow: "0 0 6px #f4c987, 0 0 12px #b8956f",
            animation: `snitch-sparkle 6.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) forwards`,
            animationDelay: `${i * 0.15}s`,
            opacity: 0,
          }}
        />
      ))}

      <style>{`
        @keyframes snitch-flight {
          0% {
            transform: translate(-50%, -50%) translate(45vw, -30vh) scale(0.35);
            opacity: 0;
          }
          6% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(35vw, -18vh) scale(0.7);
          }
          /* Entry glide */
          14% {
            transform: translate(-50%, -50%) translate(15vw, -5vh) scale(1);
          }
          /* First hover */
          20%, 26% {
            transform: translate(-50%, -50%) translate(15vw, -5vh) scale(1);
          }
          /* Dart left-down */
          34% {
            transform: translate(-50%, -50%) translate(-18vw, 8vh) scale(1.1);
          }
          /* Hover again */
          38%, 44% {
            transform: translate(-50%, -50%) translate(-18vw, 8vh) scale(1.1);
          }
          /* Dart up-right */
          52% {
            transform: translate(-50%, -50%) translate(12vw, -12vh) scale(1.15);
          }
          /* Micro-hover */
          56%, 60% {
            transform: translate(-50%, -50%) translate(12vw, -12vh) scale(1.15);
          }
          /* Dart center — the "catch" moment */
          70% {
            transform: translate(-50%, -50%) translate(0, 0) scale(1.4);
          }
          /* Final hover center */
          74%, 82% {
            transform: translate(-50%, -50%) translate(0, 0) scale(1.4);
          }
          /* Dive toward projects */
          92% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(-5vw, 30vh) scale(0.9);
          }
          100% {
            transform: translate(-50%, -50%) translate(-10vw, 65vh) scale(0.25);
            opacity: 0;
          }
        }
        @keyframes snitch-sparkle {
          0%, 100% { opacity: 0; }
          6% { opacity: 0.9; transform: translate(-50%, -50%) translate(35vw, -18vh); }
          14% { transform: translate(-50%, -50%) translate(15vw, -5vh); }
          22% { opacity: 0.6; transform: translate(-50%, -50%) translate(15vw, -5vh); }
          34% { opacity: 0.8; transform: translate(-50%, -50%) translate(-18vw, 8vh); }
          44% { opacity: 0.4; transform: translate(-50%, -50%) translate(-18vw, 8vh); }
          52% { opacity: 0.8; transform: translate(-50%, -50%) translate(12vw, -12vh); }
          60% { opacity: 0.4; transform: translate(-50%, -50%) translate(12vw, -12vh); }
          70% { opacity: 0.8; transform: translate(-50%, -50%) translate(0, 0); }
          82% { opacity: 0.3; transform: translate(-50%, -50%) translate(0, 0); }
          92% { opacity: 0.2; transform: translate(-50%, -50%) translate(-5vw, 30vh); }
        }
        @keyframes snitch-glow-pulse {
          0%, 100% { opacity: 0; }
          30%, 80% { opacity: 1; }
        }
        /* Wings flutter is realistic — barely visible blur */
        @keyframes wing-flutter-left {
          0%, 100% { transform: rotate(-12deg) scaleY(1) scaleX(1); opacity: 0.75; }
          50% { transform: rotate(28deg) scaleY(0.15) scaleX(0.7); opacity: 0.35; }
        }
        @keyframes wing-flutter-right {
          0%, 100% { transform: rotate(12deg) scaleY(1) scaleX(1); opacity: 0.75; }
          50% { transform: rotate(-28deg) scaleY(0.15) scaleX(0.7); opacity: 0.35; }
        }
        @keyframes wing-blur {
          0%, 100% { opacity: 0.15; transform: scaleX(1.2) scaleY(1); }
          50% { opacity: 0.35; transform: scaleX(1.4) scaleY(0.2); }
        }
        @keyframes body-shimmer {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.25); }
        }
        @keyframes body-hover-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
      `}</style>
    </div>
  );
}

function FlyingSnitch() {
  // Feather-comb wings: individual thin gold feathers like piano keys
  const leftFeatherCount = 26;
  const rightFeatherCount = 26;

  return (
    <svg width="240" height="130" viewBox="0 0 240 130" style={{ transform: "translate(-50%, -50%)" }}>
      <defs>
        {/* Rich antique gold body — movie-accurate warm tones */}
        <radialGradient id="snitch-body" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff5c4" />
          <stop offset="18%" stopColor="#ffdc7a" />
          <stop offset="45%" stopColor="#d4a24a" />
          <stop offset="75%" stopColor="#8b5f1e" />
          <stop offset="100%" stopColor="#2a1808" />
        </radialGradient>
        <radialGradient id="snitch-body-outer" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#c88a20" stopOpacity="0" />
          <stop offset="80%" stopColor="#3a2410" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#1a0f08" stopOpacity="1" />
        </radialGradient>
        <radialGradient id="snitch-highlight" cx="30%" cy="25%" r="35%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#fff5c4" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        {/* Feather shaft — gold gradient along its length */}
        <linearGradient id="snitch-feather" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5d078" />
          <stop offset="50%" stopColor="#c88a20" />
          <stop offset="100%" stopColor="#6b4610" />
        </linearGradient>
        <linearGradient id="snitch-feather-mirror" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f5d078" />
          <stop offset="50%" stopColor="#c88a20" />
          <stop offset="100%" stopColor="#6b4610" />
        </linearGradient>

        {/* Wing spine (the ribbed backbone the feathers hang from) */}
        <linearGradient id="snitch-spine" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#8b5f1e" />
          <stop offset="50%" stopColor="#d4a24a" />
          <stop offset="100%" stopColor="#8b5f1e" />
        </linearGradient>
      </defs>

      {/* Motion blur ghost of wings — creates the "invisible fluttering" look */}
      <g style={{ transformOrigin: "120px 65px", animation: "wing-blur 0.07s ease-in-out infinite" }}>
        <ellipse cx="60" cy="55" rx="55" ry="10" fill="#d4a24a" opacity="0.12" />
        <ellipse cx="180" cy="55" rx="55" ry="10" fill="#d4a24a" opacity="0.12" />
      </g>

      {/* LEFT WING — feather comb curving outward and upward */}
      <g
        style={{
          transformOrigin: "120px 65px",
          animation: "wing-flutter-left 0.06s ease-in-out infinite",
        }}
      >
        {/* Feather comb — individual thin feathers */}
        {Array.from({ length: leftFeatherCount }).map((_, i) => {
          const t = i / (leftFeatherCount - 1); // 0 → 1 from inner to outer tip
          // Anchor along spine (curves from body toward tip)
          const anchorX = 108 - t * 96; // 108 → 12
          const anchorY = 65 - Math.sin(t * Math.PI * 0.6) * 18; // gentle upward arc
          // Feather length grows toward the middle, tapers at both ends
          const len = 8 + Math.sin(t * Math.PI) * 32;
          // Feather angle — droops downward, more vertical toward outer tip
          const angle = -75 + t * 15; // -75deg (near vertical down) at inner, -60deg toward tip
          const rad = (angle * Math.PI) / 180;
          const endX = anchorX + Math.cos(rad) * len;
          const endY = anchorY - Math.sin(rad) * len;
          const opacity = 0.75 + Math.sin(t * Math.PI) * 0.2;
          return (
            <line
              key={`lf-${i}`}
              x1={anchorX}
              y1={anchorY}
              x2={endX}
              y2={endY}
              stroke="url(#snitch-feather)"
              strokeWidth={1.1}
              strokeLinecap="round"
              opacity={opacity}
            />
          );
        })}

        {/* Wing spine — arches over the top of the feather comb */}
        <path
          d="M 108 65 Q 80 42, 40 40 Q 18 42, 12 50"
          stroke="url(#snitch-spine)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        {/* Spine highlight */}
        <path
          d="M 108 65 Q 80 42, 40 40 Q 18 42, 12 50"
          stroke="#fff5c4"
          strokeWidth="0.6"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Filigree base — where wing attaches to body */}
        <path
          d="M 105 60 Q 111 63, 113 68 Q 108 71, 103 70 Z"
          fill="#c88a20"
          stroke="#5a3d10"
          strokeWidth="0.5"
        />
        <path
          d="M 106 62 Q 110 65, 111 68"
          stroke="#fff5c4"
          strokeWidth="0.4"
          fill="none"
          opacity="0.7"
        />
      </g>

      {/* RIGHT WING — mirror */}
      <g
        style={{
          transformOrigin: "120px 65px",
          animation: "wing-flutter-right 0.06s ease-in-out infinite",
        }}
      >
        {Array.from({ length: rightFeatherCount }).map((_, i) => {
          const t = i / (rightFeatherCount - 1);
          const anchorX = 132 + t * 96; // 132 → 228
          const anchorY = 65 - Math.sin(t * Math.PI * 0.6) * 18;
          const len = 8 + Math.sin(t * Math.PI) * 32;
          const angle = -105 - t * 15; // mirror of left
          const rad = (angle * Math.PI) / 180;
          const endX = anchorX + Math.cos(rad) * len;
          const endY = anchorY - Math.sin(rad) * len;
          const opacity = 0.75 + Math.sin(t * Math.PI) * 0.2;
          return (
            <line
              key={`rf-${i}`}
              x1={anchorX}
              y1={anchorY}
              x2={endX}
              y2={endY}
              stroke="url(#snitch-feather-mirror)"
              strokeWidth={1.1}
              strokeLinecap="round"
              opacity={opacity}
            />
          );
        })}

        <path
          d="M 132 65 Q 160 42, 200 40 Q 222 42, 228 50"
          stroke="url(#snitch-spine)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 132 65 Q 160 42, 200 40 Q 222 42, 228 50"
          stroke="#fff5c4"
          strokeWidth="0.6"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />

        <path
          d="M 135 60 Q 129 63, 127 68 Q 132 71, 137 70 Z"
          fill="#c88a20"
          stroke="#5a3d10"
          strokeWidth="0.5"
        />
        <path
          d="M 134 62 Q 130 65, 129 68"
          stroke="#fff5c4"
          strokeWidth="0.4"
          fill="none"
          opacity="0.7"
        />
      </g>

      {/* GOLDEN BODY */}
      <g style={{
        transformOrigin: "120px 65px",
        animation: "body-shimmer 0.9s ease-in-out infinite, body-hover-bob 2s ease-in-out infinite"
      }}>
        {/* Outer glow halos */}
        <circle cx="120" cy="65" r="32" fill="#f4c987" opacity="0.12" />
        <circle cx="120" cy="65" r="28" fill="#f4c987" opacity="0.25" />
        <circle cx="120" cy="65" r="25" fill="#f4c987" opacity="0.4" />

        {/* Dark backing (gives depth) */}
        <circle cx="120" cy="65" r="23" fill="url(#snitch-body-outer)" />

        {/* Main golden ball */}
        <circle cx="120" cy="65" r="21.5" fill="url(#snitch-body)" />

        {/* Filigree curves forming the movie's signature "heart" pattern
             — two arcs sweeping down from the wing bases, meeting at bottom */}
        <path
          d="M 105 60
             Q 110 72, 120 82
             Q 130 72, 135 60"
          stroke="#5a3d10"
          strokeWidth="0.9"
          fill="none"
          opacity="0.85"
        />
        {/* Inner parallel filigree */}
        <path
          d="M 107 61
             Q 112 71, 120 79
             Q 128 71, 133 61"
          stroke="#7a5218"
          strokeWidth="0.5"
          fill="none"
          opacity="0.6"
        />
        {/* Outer filigree — curls just under wing attachment */}
        <path
          d="M 103 58 Q 106 66, 111 70"
          stroke="#5a3d10"
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M 137 58 Q 134 66, 129 70"
          stroke="#5a3d10"
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />

        {/* Top center engraved seam (between the wings) */}
        <path
          d="M 120 44 Q 118 52, 120 60 Q 122 52, 120 44 Z"
          fill="#8b5f1e"
          opacity="0.6"
        />
        <path d="M 120 44 L 120 60" stroke="#3a2410" strokeWidth="0.4" opacity="0.7" />

        {/* Engraved italic inscription "I open at the close" — curved on lower body */}
        <defs>
          <path id="snitch-arc" d="M 105 68 Q 120 78, 135 68" fill="none" />
        </defs>
        <text
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontSize="4.5"
          fill="#3a2410"
          opacity="0.85"
          letterSpacing="0.3"
        >
          <textPath href="#snitch-arc" startOffset="50%" textAnchor="middle">
            Swift as thought
          </textPath>
        </text>

        {/* Bright highlight (glossy metal reflection) */}
        <ellipse cx="112" cy="55" rx="7.5" ry="5" fill="url(#snitch-highlight)" />
        <circle cx="110" cy="53" r="2" fill="#ffffff" opacity="0.9" />
        <circle cx="114" cy="56" r="0.9" fill="#ffffff" opacity="0.65" />

        {/* Subtle equatorial shading for volume */}
        <ellipse cx="120" cy="78" rx="18" ry="4" fill="#1a0f08" opacity="0.35" />
      </g>
    </svg>
  );
}
