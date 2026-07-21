"use client";

import { useEffect, useState } from "react";

export default function PerchedOwl() {
  const [blink, setBlink] = useState(false);
  const [headTilt, setHeadTilt] = useState(0);
  const [wingRuffle, setWingRuffle] = useState(false);

  // Blink at irregular intervals — double-blink sometimes
  useEffect(() => {
    let cancelled = false;
    const scheduleBlink = () => {
      const delay = 2500 + Math.random() * 3500;
      setTimeout(() => {
        if (cancelled) return;
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        // occasional double-blink
        if (Math.random() > 0.7) {
          setTimeout(() => {
            if (cancelled) return;
            setBlink(true);
            setTimeout(() => setBlink(false), 130);
          }, 260);
        }
        scheduleBlink();
      }, delay);
    };
    scheduleBlink();
    return () => {
      cancelled = true;
    };
  }, []);

  // Head tilts left/right occasionally
  useEffect(() => {
    let cancelled = false;
    const scheduleTilt = () => {
      const delay = 4000 + Math.random() * 5000;
      setTimeout(() => {
        if (cancelled) return;
        const dir = Math.random() > 0.5 ? 1 : -1;
        setHeadTilt(dir * (6 + Math.random() * 8));
        setTimeout(() => !cancelled && setHeadTilt(0), 900);
        scheduleTilt();
      }, delay);
    };
    scheduleTilt();
    return () => {
      cancelled = true;
    };
  }, []);

  // Wing ruffle rarely
  useEffect(() => {
    let cancelled = false;
    const scheduleRuffle = () => {
      const delay = 8000 + Math.random() * 10000;
      setTimeout(() => {
        if (cancelled) return;
        setWingRuffle(true);
        setTimeout(() => !cancelled && setWingRuffle(false), 500);
        scheduleRuffle();
      }, delay);
    };
    scheduleRuffle();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative select-none" style={{ width: 280, height: 340 }} aria-hidden>
      <svg viewBox="0 0 280 340" width="100%" height="100%">
        <defs>
          {/* Body plumage — warm brown gradient */}
          <radialGradient id="body-grad" cx="0.5" cy="0.4" r="0.7">
            <stop offset="0%" stopColor="#8b6b48" />
            <stop offset="60%" stopColor="#5a4028" />
            <stop offset="100%" stopColor="#2e1f12" />
          </radialGradient>

          {/* Chest — creamy speckled */}
          <radialGradient id="chest-grad" cx="0.5" cy="0.5" r="0.6">
            <stop offset="0%" stopColor="#e8d4a8" />
            <stop offset="80%" stopColor="#a68858" />
            <stop offset="100%" stopColor="#6b4d30" />
          </radialGradient>

          {/* Face disk */}
          <radialGradient id="face-grad" cx="0.5" cy="0.5" r="0.6">
            <stop offset="0%" stopColor="#d4b078" />
            <stop offset="70%" stopColor="#8b6b48" />
            <stop offset="100%" stopColor="#3a2818" />
          </radialGradient>

          {/* Eye — amber glow */}
          <radialGradient id="eye-grad" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fff4c4" />
            <stop offset="40%" stopColor="#ffb84d" />
            <stop offset="90%" stopColor="#c47a1e" />
            <stop offset="100%" stopColor="#5a3010" />
          </radialGradient>

          {/* Feather pattern */}
          <pattern id="feathers" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="0.8" fill="rgba(0,0,0,0.25)" />
          </pattern>

          <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="0" dy="4" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.6" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Perch shadow */}
        <ellipse cx="140" cy="322" rx="80" ry="6" fill="rgba(0,0,0,0.5)" />

        {/* Wooden perch */}
        <g>
          <rect x="40" y="304" width="200" height="14" rx="7" fill="#3a2818" />
          <rect x="40" y="304" width="200" height="4" rx="2" fill="#5a3a20" />
          {/* Wood grain */}
          <path d="M 55 311 Q 100 309, 150 311 T 235 311" stroke="#1a0f08" strokeWidth="0.5" fill="none" opacity="0.6" />
          <path d="M 60 314 Q 110 312, 160 314 T 232 314" stroke="#1a0f08" strokeWidth="0.5" fill="none" opacity="0.5" />
        </g>

        {/* === FEET (independent shuffle) === */}
        <g fill="#c9a875">
          {/* Left foot */}
          <g style={{ transformOrigin: "120px 302px", animation: "owl-foot-left 3.4s ease-in-out infinite" }}>
            <path d="M 118 295 L 114 308 L 118 306 L 122 308 L 126 306 L 122 296 Z" />
            <circle cx="114" cy="309" r="2" />
            <circle cx="122" cy="311" r="2" />
            <circle cx="118" cy="310" r="1.6" />
          </g>
          {/* Right foot */}
          <g style={{ transformOrigin: "160px 302px", animation: "owl-foot-right 2.9s ease-in-out infinite" }}>
            <path d="M 158 295 L 154 308 L 158 306 L 162 308 L 166 306 L 162 296 Z" />
            <circle cx="154" cy="309" r="2" />
            <circle cx="162" cy="311" r="2" />
            <circle cx="158" cy="310" r="1.6" />
          </g>
        </g>

        {/* === OWL BODY (breathing + weight-shift sway) === */}
        <g style={{ transformOrigin: "140px 300px", animation: "owl-sway 4.2s ease-in-out infinite" }}>
        <g style={{ transformOrigin: "140px 210px", animation: "owl-breathe 4s ease-in-out infinite" }}>
          {/* Tail feathers */}
          <g>
            <path d="M 115 265 L 108 305 L 118 300 Z" fill="#3a2818" />
            <path d="M 130 265 L 128 310 L 138 305 Z" fill="#4a3020" />
            <path d="M 150 265 L 152 310 L 142 305 Z" fill="#4a3020" />
            <path d="M 165 265 L 172 305 L 162 300 Z" fill="#3a2818" />
          </g>

          {/* Main body */}
          <ellipse cx="140" cy="220" rx="62" ry="70" fill="url(#body-grad)" filter="url(#soft-shadow)" />
          <ellipse cx="140" cy="220" rx="62" ry="70" fill="url(#feathers)" opacity="0.5" />

          {/* Chest / belly (creamy) */}
          <ellipse cx="140" cy="225" rx="42" ry="55" fill="url(#chest-grad)" />

          {/* Chest speckles / streaks */}
          <g fill="rgba(60,40,20,0.55)">
            <ellipse cx="125" cy="200" rx="1.5" ry="4" />
            <ellipse cx="140" cy="195" rx="1.5" ry="4" />
            <ellipse cx="155" cy="200" rx="1.5" ry="4" />
            <ellipse cx="120" cy="220" rx="1.5" ry="4" />
            <ellipse cx="135" cy="220" rx="1.5" ry="4" />
            <ellipse cx="150" cy="220" rx="1.5" ry="4" />
            <ellipse cx="160" cy="222" rx="1.5" ry="4" />
            <ellipse cx="128" cy="245" rx="1.5" ry="4" />
            <ellipse cx="143" cy="248" rx="1.5" ry="4" />
            <ellipse cx="158" cy="245" rx="1.5" ry="4" />
            <ellipse cx="135" cy="268" rx="1.5" ry="4" />
            <ellipse cx="148" cy="270" rx="1.5" ry="4" />
          </g>

          {/* === WINGS === */}
          <g
            style={{
              transformOrigin: "78px 200px",
              transform: wingRuffle ? "rotate(-8deg)" : "rotate(0deg)",
              transition: "transform 0.15s ease-out",
            }}
          >
            {/* Subtle micro-twitch on the whole left wing */}
            <g style={{ transformOrigin: "78px 200px", animation: "owl-wing-micro-l 3.8s ease-in-out infinite" }}>
              <path
                d="M 88 175 Q 55 180, 60 240 Q 65 275, 105 275 Q 100 220, 88 175 Z"
                fill="url(#body-grad)"
                filter="url(#soft-shadow)"
              />
              <path
                d="M 88 175 Q 55 180, 60 240 Q 65 275, 105 275 Q 100 220, 88 175 Z"
                fill="url(#feathers)"
                opacity="0.6"
              />
              {/* Feather lines */}
              <path d="M 72 200 Q 82 230, 92 265" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.4" />
              <path d="M 82 195 Q 90 230, 98 265" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.4" />
              {/* Wing-tip feather twitch */}
              <g style={{ transformOrigin: "82px 268px", animation: "owl-tip-twitch-l 4.2s ease-in-out infinite" }}>
                <path d="M 76 258 Q 82 268, 90 274" stroke="#1a0f08" strokeWidth="1.2" fill="none" opacity="0.5" />
                <path d="M 82 260 Q 88 270, 96 275" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.4" />
              </g>
            </g>
          </g>

          <g
            style={{
              transformOrigin: "202px 200px",
              transform: wingRuffle ? "rotate(8deg)" : "rotate(0deg)",
              transition: "transform 0.15s ease-out",
            }}
          >
            <g style={{ transformOrigin: "202px 200px", animation: "owl-wing-micro-r 3.3s ease-in-out infinite" }}>
              <path
                d="M 192 175 Q 225 180, 220 240 Q 215 275, 175 275 Q 180 220, 192 175 Z"
                fill="url(#body-grad)"
                filter="url(#soft-shadow)"
              />
              <path
                d="M 192 175 Q 225 180, 220 240 Q 215 275, 175 275 Q 180 220, 192 175 Z"
                fill="url(#feathers)"
                opacity="0.6"
              />
              <path d="M 208 200 Q 198 230, 188 265" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.4" />
              <path d="M 198 195 Q 190 230, 182 265" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.4" />
              <g style={{ transformOrigin: "198px 268px", animation: "owl-tip-twitch-r 5.3s ease-in-out infinite" }}>
                <path d="M 204 258 Q 198 268, 190 274" stroke="#1a0f08" strokeWidth="1.2" fill="none" opacity="0.5" />
                <path d="M 198 260 Q 192 270, 184 275" stroke="#1a0f08" strokeWidth="1" fill="none" opacity="0.4" />
              </g>
            </g>
          </g>
        </g>
        </g>

        {/* === HEAD (tilts) === */}
        <g
          style={{
            transformOrigin: "140px 155px",
            transform: `rotate(${headTilt}deg)`,
            transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Head/skull */}
          <ellipse cx="140" cy="140" rx="58" ry="55" fill="url(#body-grad)" filter="url(#soft-shadow)" />
          <ellipse cx="140" cy="140" rx="58" ry="55" fill="url(#feathers)" opacity="0.4" />

          {/* Ear tufts (Great Horned Owl style) */}
          <path d="M 96 100 Q 92 78, 100 82 Q 104 90, 105 110 Z" fill="#3a2818" />
          <path d="M 184 100 Q 188 78, 180 82 Q 176 90, 175 110 Z" fill="#3a2818" />

          {/* Face disk (heart-shaped) */}
          <path
            d="M 140 100 Q 100 105, 90 140 Q 88 175, 140 180 Q 192 175, 190 140 Q 180 105, 140 100 Z"
            fill="url(#face-grad)"
          />

          {/* Face disk outline (feather ridge) */}
          <path
            d="M 140 100 Q 100 105, 90 140 Q 88 175, 140 180 Q 192 175, 190 140 Q 180 105, 140 100 Z"
            fill="none"
            stroke="#2e1f12"
            strokeWidth="2"
            opacity="0.6"
          />

          {/* Eye sockets (dark rings) */}
          <ellipse cx="118" cy="140" rx="18" ry="19" fill="#1a0f08" />
          <ellipse cx="162" cy="140" rx="18" ry="19" fill="#1a0f08" />

          {/* Eyes (amber) — scaleY animates for blink */}
          <g style={{ transformOrigin: "118px 140px", transform: blink ? "scaleY(0.05)" : "scaleY(1)", transition: "transform 0.1s ease-out" }}>
            <ellipse cx="118" cy="140" rx="15" ry="16" fill="url(#eye-grad)" />
            {/* Pupil */}
            <circle cx="118" cy="141" r="6" fill="#0a0500" />
            {/* Highlight */}
            <circle cx="115" cy="137" r="2.5" fill="#fff8dc" opacity="0.95" />
            <circle cx="120" cy="144" r="1" fill="#fff8dc" opacity="0.7" />
          </g>
          <g style={{ transformOrigin: "162px 140px", transform: blink ? "scaleY(0.05)" : "scaleY(1)", transition: "transform 0.1s ease-out" }}>
            <ellipse cx="162" cy="140" rx="15" ry="16" fill="url(#eye-grad)" />
            <circle cx="162" cy="141" r="6" fill="#0a0500" />
            <circle cx="159" cy="137" r="2.5" fill="#fff8dc" opacity="0.95" />
            <circle cx="164" cy="144" r="1" fill="#fff8dc" opacity="0.7" />
          </g>

          {/* Eyelid line (top) — a subtle brow */}
          <path d="M 103 128 Q 118 122, 133 128" stroke="#1a0f08" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 147 128 Q 162 122, 177 128" stroke="#1a0f08" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Beak */}
          <path d="M 135 158 L 145 158 L 140 172 Z" fill="#4a2f18" />
          <path d="M 137 160 L 143 160 L 140 168 Z" fill="#2a1808" />
        </g>

        <style>{`
          @keyframes owl-breathe {
            0%, 100% { transform: scaleY(1); }
            50% { transform: scaleY(1.015) scaleX(0.995); }
          }
          @keyframes owl-sway {
            0%, 100% { transform: rotate(0deg) translateX(0); }
            25% { transform: rotate(-3deg) translateX(-4px); }
            60% { transform: rotate(2.5deg) translateX(4px); }
          }
          @keyframes owl-foot-left {
            0%, 18%, 34%, 62%, 74%, 100% { transform: translate(0, 0) rotate(0deg); }
            22% { transform: translate(-3px, -5px) rotate(-8deg); }
            28% { transform: translate(-2px, -2px) rotate(-4deg); }
            66% { transform: translate(2px, -3px) rotate(5deg); }
            70% { transform: translate(1px, 0) rotate(2deg); }
          }
          @keyframes owl-foot-right {
            0%, 38%, 54%, 82%, 94%, 100% { transform: translate(0, 0) rotate(0deg); }
            42% { transform: translate(3px, -5px) rotate(8deg); }
            48% { transform: translate(2px, -2px) rotate(4deg); }
            86% { transform: translate(-2px, -3px) rotate(-5deg); }
            90% { transform: translate(-1px, 0) rotate(-2deg); }
          }
          @keyframes owl-wing-micro-l {
            0%, 25%, 42%, 65%, 82%, 100% { transform: rotate(0deg) translateY(0); }
            30% { transform: rotate(-7deg) translateY(-2px); }
            35% { transform: rotate(-3deg) translateY(-1px); }
            70% { transform: rotate(-5deg) translateY(-1.5px); }
            75% { transform: rotate(-2deg); }
          }
          @keyframes owl-wing-micro-r {
            0%, 15%, 32%, 55%, 72%, 100% { transform: rotate(0deg) translateY(0); }
            20% { transform: rotate(5deg) translateY(-1.5px); }
            25% { transform: rotate(2deg); }
            60% { transform: rotate(7deg) translateY(-2px); }
            65% { transform: rotate(3deg) translateY(-1px); }
          }
          @keyframes owl-tip-twitch-l {
            0%, 35%, 50%, 100% { transform: rotate(0deg); }
            40% { transform: rotate(-18deg); }
            45% { transform: rotate(-8deg); }
          }
          @keyframes owl-tip-twitch-r {
            0%, 55%, 70%, 100% { transform: rotate(0deg); }
            60% { transform: rotate(18deg); }
            65% { transform: rotate(8deg); }
          }
        `}</style>
      </svg>
    </div>
  );
}
