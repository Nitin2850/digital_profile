"use client";

export default function PerchedSnitch() {
  const leftFeatherCount = 26;
  const rightFeatherCount = 26;

  return (
    <div
      className="relative"
      style={{
        width: 240,
        height: 140,
        filter:
          "drop-shadow(0 0 20px rgba(244, 201, 135, 0.5)) drop-shadow(0 0 40px rgba(212, 165, 116, 0.3))",
      }}
      aria-hidden
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          animation: "perched-snitch-bob 3.4s ease-in-out infinite",
        }}
      >
        <svg width="240" height="130" viewBox="0 0 240 130">
          <defs>
            <radialGradient id="ps-body" cx="38%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#fff5c4" />
              <stop offset="18%" stopColor="#ffdc7a" />
              <stop offset="45%" stopColor="#d4a24a" />
              <stop offset="75%" stopColor="#8b5f1e" />
              <stop offset="100%" stopColor="#2a1808" />
            </radialGradient>
            <radialGradient id="ps-body-outer" cx="50%" cy="60%" r="60%">
              <stop offset="0%" stopColor="#c88a20" stopOpacity="0" />
              <stop offset="80%" stopColor="#3a2410" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#1a0f08" stopOpacity="1" />
            </radialGradient>
            <radialGradient id="ps-highlight" cx="30%" cy="25%" r="35%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#fff5c4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ps-feather" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f5d078" />
              <stop offset="50%" stopColor="#c88a20" />
              <stop offset="100%" stopColor="#6b4610" />
            </linearGradient>
            <linearGradient id="ps-spine" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#8b5f1e" />
              <stop offset="50%" stopColor="#d4a24a" />
              <stop offset="100%" stopColor="#8b5f1e" />
            </linearGradient>
          </defs>

          {/* Motion blur ghost */}
          <g style={{ transformOrigin: "120px 65px", animation: "ps-wing-blur 0.07s ease-in-out infinite" }}>
            <ellipse cx="60" cy="55" rx="55" ry="10" fill="#d4a24a" opacity="0.12" />
            <ellipse cx="180" cy="55" rx="55" ry="10" fill="#d4a24a" opacity="0.12" />
          </g>

          {/* LEFT WING */}
          <g style={{ transformOrigin: "120px 65px", animation: "ps-wing-left 0.06s ease-in-out infinite" }}>
            {Array.from({ length: leftFeatherCount }).map((_, i) => {
              const t = i / (leftFeatherCount - 1);
              const anchorX = 108 - t * 96;
              const anchorY = 65 - Math.sin(t * Math.PI * 0.6) * 18;
              const len = 8 + Math.sin(t * Math.PI) * 32;
              const angle = -75 + t * 15;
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
                  stroke="url(#ps-feather)"
                  strokeWidth={1.1}
                  strokeLinecap="round"
                  opacity={opacity}
                />
              );
            })}
            <path
              d="M 108 65 Q 80 42, 40 40 Q 18 42, 12 50"
              stroke="url(#ps-spine)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 108 65 Q 80 42, 40 40 Q 18 42, 12 50"
              stroke="#fff5c4"
              strokeWidth="0.6"
              fill="none"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M 105 60 Q 111 63, 113 68 Q 108 71, 103 70 Z"
              fill="#c88a20"
              stroke="#5a3d10"
              strokeWidth="0.5"
            />
          </g>

          {/* RIGHT WING */}
          <g style={{ transformOrigin: "120px 65px", animation: "ps-wing-right 0.06s ease-in-out infinite" }}>
            {Array.from({ length: rightFeatherCount }).map((_, i) => {
              const t = i / (rightFeatherCount - 1);
              const anchorX = 132 + t * 96;
              const anchorY = 65 - Math.sin(t * Math.PI * 0.6) * 18;
              const len = 8 + Math.sin(t * Math.PI) * 32;
              const angle = -105 - t * 15;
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
                  stroke="url(#ps-feather)"
                  strokeWidth={1.1}
                  strokeLinecap="round"
                  opacity={opacity}
                />
              );
            })}
            <path
              d="M 132 65 Q 160 42, 200 40 Q 222 42, 228 50"
              stroke="url(#ps-spine)"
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
          </g>

          {/* BODY */}
          <g style={{ transformOrigin: "120px 65px", animation: "ps-shimmer 1.6s ease-in-out infinite" }}>
            <circle cx="120" cy="65" r="32" fill="#f4c987" opacity="0.12" />
            <circle cx="120" cy="65" r="28" fill="#f4c987" opacity="0.25" />
            <circle cx="120" cy="65" r="25" fill="#f4c987" opacity="0.4" />
            <circle cx="120" cy="65" r="23" fill="url(#ps-body-outer)" />
            <circle cx="120" cy="65" r="21.5" fill="url(#ps-body)" />

            {/* Heart filigree */}
            <path d="M 105 60 Q 110 72, 120 82 Q 130 72, 135 60" stroke="#5a3d10" strokeWidth="0.9" fill="none" opacity="0.85" />
            <path d="M 107 61 Q 112 71, 120 79 Q 128 71, 133 61" stroke="#7a5218" strokeWidth="0.5" fill="none" opacity="0.6" />
            <path d="M 103 58 Q 106 66, 111 70" stroke="#5a3d10" strokeWidth="0.7" fill="none" opacity="0.7" />
            <path d="M 137 58 Q 134 66, 129 70" stroke="#5a3d10" strokeWidth="0.7" fill="none" opacity="0.7" />

            <path d="M 120 44 Q 118 52, 120 60 Q 122 52, 120 44 Z" fill="#8b5f1e" opacity="0.6" />
            <path d="M 120 44 L 120 60" stroke="#3a2410" strokeWidth="0.4" opacity="0.7" />

            {/* Inscription */}
            <defs>
              <path id="ps-arc" d="M 105 68 Q 120 78, 135 68" fill="none" />
            </defs>
            <text
              fontFamily="Georgia, serif"
              fontStyle="italic"
              fontSize="4.5"
              fill="#3a2410"
              opacity="0.85"
              letterSpacing="0.3"
            >
              <textPath href="#ps-arc" startOffset="50%" textAnchor="middle">
                Swift as thought
              </textPath>
            </text>

            <ellipse cx="112" cy="55" rx="7.5" ry="5" fill="url(#ps-highlight)" />
            <circle cx="110" cy="53" r="2" fill="#ffffff" opacity="0.9" />
            <circle cx="114" cy="56" r="0.9" fill="#ffffff" opacity="0.65" />
            <ellipse cx="120" cy="78" rx="18" ry="4" fill="#1a0f08" opacity="0.35" />
          </g>
        </svg>
      </div>

      <style>{`
        @keyframes perched-snitch-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes ps-wing-left {
          0%, 100% { transform: rotate(-6deg) scaleY(1); opacity: 0.9; }
          50% { transform: rotate(14deg) scaleY(0.25); opacity: 0.45; }
        }
        @keyframes ps-wing-right {
          0%, 100% { transform: rotate(6deg) scaleY(1); opacity: 0.9; }
          50% { transform: rotate(-14deg) scaleY(0.25); opacity: 0.45; }
        }
        @keyframes ps-wing-blur {
          0%, 100% { opacity: 0.15; transform: scaleX(1.15) scaleY(1); }
          50% { opacity: 0.35; transform: scaleX(1.35) scaleY(0.25); }
        }
        @keyframes ps-shimmer {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.18); }
        }
      `}</style>
    </div>
  );
}
