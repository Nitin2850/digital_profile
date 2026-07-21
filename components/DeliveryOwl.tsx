"use client";

import { useEffect, useRef, useState } from "react";

export default function DeliveryOwl() {
  const [flying, setFlying] = useState(false);
  const flightId = useRef(0);

  useEffect(() => {
    const onSummon = (e: Event) => {
      const detail = (e as CustomEvent).detail as { targetId: string };
      const target = document.getElementById(detail.targetId);
      if (!target) return;

      flightId.current += 1;
      setFlying(true);

      // Delay scroll so viewer can watch the owl arrive before viewport shifts
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 2500);

      // Total flight duration
      setTimeout(() => setFlying(false), 5500);
    };

    window.addEventListener("summon-owl", onSummon as EventListener);
    return () => window.removeEventListener("summon-owl", onSummon as EventListener);
  }, []);

  if (!flying) return null;

  return (
    <div
      key={flightId.current}
      className="pointer-events-none fixed inset-0 z-[9998] flex items-center justify-center"
      aria-hidden
      style={{ perspective: 1400, perspectiveOrigin: "50% 50%" }}
    >
      {/* Owl sits in the visual center of the viewport and traces a slow arc across it */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          transformStyle: "preserve-3d",
          animation: "owl-arc-center 5.5s cubic-bezier(0.4, 0.05, 0.35, 1) forwards",
          filter:
            "drop-shadow(0 20px 40px rgba(0,0,0,0.8)) drop-shadow(0 0 30px rgba(184,149,111,0.35))",
        }}
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            animation: "owl-depth 5.5s ease-in-out forwards",
          }}
        >
          <FlyingBigOwl />
        </div>
      </div>

      <style>{`
        @keyframes owl-arc-center {
          0% {
            transform: translate(-50%, -50%) translate(45vw, -30vh);
            opacity: 0;
          }
          15% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(30vw, -15vh);
          }
          40% {
            transform: translate(-50%, -50%) translate(10vw, -5vh);
          }
          55% {
            transform: translate(-50%, -50%) translate(0, 0);
          }
          75% {
            transform: translate(-50%, -50%) translate(-10vw, 8vh);
          }
          90% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(-30vw, 18vh);
          }
          100% {
            transform: translate(-50%, -50%) translate(-50vw, 30vh);
            opacity: 0;
          }
        }
        @keyframes owl-depth {
          0% {
            transform: translateZ(-400px) rotateZ(-15deg) scale(0.45);
            filter: blur(3px);
          }
          20% {
            transform: translateZ(-100px) rotateZ(-8deg) scale(0.8);
            filter: blur(0px);
          }
          55% {
            transform: translateZ(250px) rotateZ(0deg) scale(1.35);
            filter: blur(0px);
          }
          80% {
            transform: translateZ(50px) rotateZ(8deg) scale(1.05);
            filter: blur(0px);
          }
          100% {
            transform: translateZ(-300px) rotateZ(18deg) scale(0.55);
            filter: blur(3px);
          }
        }
        @keyframes owl-wing-flap-slow {
          0%, 100% {
            transform: rotate(-8deg) scaleY(1);
          }
          50% {
            transform: rotate(28deg) scaleY(0.55);
          }
        }
        @keyframes owl-wing-flap-slow-right {
          0%, 100% {
            transform: rotate(8deg) scaleY(1);
          }
          50% {
            transform: rotate(-28deg) scaleY(0.55);
          }
        }
        @keyframes owl-body-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

function FlyingBigOwl() {
  const body = "#5a4028";
  const wing = "#3a2818";
  const wingLight = "#6b4d30";
  const chest = "#c9a875";
  const face = "#8b6b48";
  const gold = "#b8956f";

  return (
    <svg width="380" height="270" viewBox="0 0 340 240">
      <defs>
        <radialGradient id="d-body" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0%" stopColor="#8b6b48" />
          <stop offset="60%" stopColor={body} />
          <stop offset="100%" stopColor="#2e1f12" />
        </radialGradient>
        <radialGradient id="d-chest" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0%" stopColor="#e8d4a8" />
          <stop offset="80%" stopColor={chest} />
          <stop offset="100%" stopColor="#6b4d30" />
        </radialGradient>
        <radialGradient id="d-eye" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff4c4" />
          <stop offset="40%" stopColor="#ffb84d" />
          <stop offset="100%" stopColor="#c47a1e" />
        </radialGradient>
        <linearGradient id="d-wing-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={wingLight} />
          <stop offset="60%" stopColor={wing} />
          <stop offset="100%" stopColor="#1a0f08" />
        </linearGradient>
      </defs>

      <g style={{ transformOrigin: "170px 130px", animation: "owl-body-bob 1.4s ease-in-out infinite" }}>
        {/* LEFT WING */}
        <g style={{ transformOrigin: "150px 130px", animation: "owl-wing-flap-slow 1.4s ease-in-out infinite" }}>
          <path
            d="M 150 130 Q 90 100, 30 110 Q 10 130, 20 155 Q 50 165, 100 155 Q 130 148, 150 140 Z"
            fill="url(#d-wing-grad)"
          />
          <path d="M 30 110 Q 35 130, 45 148" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 45 108 Q 50 130, 60 150" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 60 108 Q 65 130, 75 152" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 78 110 Q 82 132, 92 154" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 96 115 Q 100 135, 108 155" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path
            d="M 30 110 L 20 108 L 25 115 Z M 45 108 L 35 105 L 40 113 Z M 60 108 L 50 104 L 55 112 Z M 78 110 L 68 106 L 73 114 Z"
            fill="#1a0f08"
            opacity="0.6"
          />
        </g>

        {/* RIGHT WING */}
        <g style={{ transformOrigin: "190px 130px", animation: "owl-wing-flap-slow-right 1.4s ease-in-out infinite" }}>
          <path
            d="M 190 130 Q 250 100, 310 110 Q 330 130, 320 155 Q 290 165, 240 155 Q 210 148, 190 140 Z"
            fill="url(#d-wing-grad)"
          />
          <path d="M 310 110 Q 305 130, 295 148" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 295 108 Q 290 130, 280 150" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 280 108 Q 275 130, 265 152" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 262 110 Q 258 132, 248 154" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M 244 115 Q 240 135, 232 155" stroke={wing} strokeWidth="2" fill="none" opacity="0.7" />
          <path
            d="M 310 110 L 320 108 L 315 115 Z M 295 108 L 305 105 L 300 113 Z M 280 108 L 290 104 L 285 112 Z M 262 110 L 272 106 L 267 114 Z"
            fill="#1a0f08"
            opacity="0.6"
          />
        </g>

        {/* BODY */}
        <ellipse cx="170" cy="140" rx="42" ry="48" fill="url(#d-body)" />
        <ellipse cx="170" cy="145" rx="26" ry="36" fill="url(#d-chest)" />
        <g fill="rgba(60,40,20,0.5)">
          <ellipse cx="160" cy="130" rx="1.2" ry="3" />
          <ellipse cx="170" cy="128" rx="1.2" ry="3" />
          <ellipse cx="180" cy="130" rx="1.2" ry="3" />
          <ellipse cx="158" cy="148" rx="1.2" ry="3" />
          <ellipse cx="170" cy="150" rx="1.2" ry="3" />
          <ellipse cx="182" cy="148" rx="1.2" ry="3" />
          <ellipse cx="163" cy="168" rx="1.2" ry="3" />
          <ellipse cx="177" cy="168" rx="1.2" ry="3" />
        </g>

        {/* Talons */}
        <g fill="#c9a875">
          <path d="M 158 180 L 154 195 L 158 193 L 162 195 L 166 193 L 162 181 Z" />
          <path d="M 178 180 L 174 195 L 178 193 L 182 195 L 186 193 L 182 181 Z" />
        </g>

        {/* Envelope */}
        <g transform="translate(148, 190)">
          <rect x="0" y="0" width="44" height="26" rx="1" fill="#f4e4c1" stroke="#8b6b48" strokeWidth="1" />
          <path d="M 0 0 L 22 16 L 44 0" stroke="#8b6b48" strokeWidth="1" fill="none" />
          <circle cx="22" cy="14" r="4" fill={gold} />
          <text x="22" y="17" textAnchor="middle" fontSize="5" fill="#3a2818" fontFamily="Georgia" fontWeight="bold">N</text>
        </g>

        {/* HEAD */}
        <g>
          <ellipse cx="170" cy="90" rx="38" ry="36" fill="url(#d-body)" />
          <path d="M 140 62 Q 138 48, 144 52 Q 148 60, 150 72 Z" fill={body} />
          <path d="M 200 62 Q 202 48, 196 52 Q 192 60, 190 72 Z" fill={body} />
          <path
            d="M 170 60 Q 138 65, 132 92 Q 130 118, 170 122 Q 210 118, 208 92 Q 202 65, 170 60 Z"
            fill={face}
          />
          <path
            d="M 170 60 Q 138 65, 132 92 Q 130 118, 170 122 Q 210 118, 208 92 Q 202 65, 170 60 Z"
            fill="none"
            stroke="#2e1f12"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <ellipse cx="155" cy="92" rx="13" ry="14" fill="#1a0f08" />
          <ellipse cx="185" cy="92" rx="13" ry="14" fill="#1a0f08" />
          <ellipse cx="155" cy="92" rx="11" ry="12" fill="url(#d-eye)" />
          <ellipse cx="185" cy="92" rx="11" ry="12" fill="url(#d-eye)" />
          <circle cx="155" cy="93" r="4.5" fill="#0a0500" />
          <circle cx="185" cy="93" r="4.5" fill="#0a0500" />
          <circle cx="152" cy="89" r="2" fill="#fff8dc" />
          <circle cx="182" cy="89" r="2" fill="#fff8dc" />
          <path d="M 142 82 Q 155 76, 168 82" stroke="#1a0f08" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M 172 82 Q 185 76, 198 82" stroke="#1a0f08" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M 165 108 L 175 108 L 170 120 Z" fill="#4a2f18" />
          <path d="M 167 110 L 173 110 L 170 117 Z" fill="#2a1808" />
        </g>
      </g>
    </svg>
  );
}
