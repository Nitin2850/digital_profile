"use client";

import { useEffect, useRef, useState } from "react";

type Puff = { id: number; x: number; life: number; size: number };

export default function DeliveryTrain() {
  const [flying, setFlying] = useState(false);
  const [puffs, setPuffs] = useState<Puff[]>([]);
  const puffIdRef = useRef(0);
  const puffTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const onSummon = (e: Event) => {
      const detail = (e as CustomEvent).detail as { targetId: string };
      const target = document.getElementById(detail.targetId);
      if (!target) return;

      setFlying(true);
      setPuffs([]);

      // Emit steam puffs while the train is on screen
      puffTimerRef.current = setInterval(() => {
        const now = Date.now();
        setPuffs((prev) => {
          const next = [
            ...prev,
            {
              id: puffIdRef.current++,
              x: 20 + Math.random() * 40,
              life: now,
              size: 40 + Math.random() * 30,
            },
          ];
          return next.slice(-40);
        });
      }, 120);

      // Trigger scroll around midway so the train really "carries" the viewport
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 2200);

      // End of flight — total duration now 5.5s
      setTimeout(() => {
        setFlying(false);
        if (puffTimerRef.current) clearInterval(puffTimerRef.current);
        setPuffs([]);
      }, 5500);
    };

    window.addEventListener("summon-train", onSummon as EventListener);
    return () => {
      window.removeEventListener("summon-train", onSummon as EventListener);
      if (puffTimerRef.current) clearInterval(puffTimerRef.current);
    };
  }, []);

  // Clean up expired puffs
  useEffect(() => {
    if (!flying) return;
    const cleanup = setInterval(() => {
      const now = Date.now();
      setPuffs((prev) => prev.filter((p) => now - p.life < 3500));
    }, 300);
    return () => clearInterval(cleanup);
  }, [flying]);

  if (!flying) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9997] overflow-hidden"
      aria-hidden
      style={{ perspective: 1200, perspectiveOrigin: "50% 60%" }}
    >
      {/* Motion streaks in background */}
      <div className="absolute inset-0" style={{ animation: "streak-fade 5.5s ease-out forwards" }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${20 + i * 5}%`,
              left: "-20%",
              width: "140%",
              height: 1,
              background: "linear-gradient(90deg, transparent, rgba(184,149,111,0.3), transparent)",
              animation: `streak-move 1.2s linear ${i * 0.1}s infinite`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>

      {/* Steam trail (positioned along the flight path) */}
      <div
        className="absolute"
        style={{
          top: "48%",
          left: 0,
          right: 0,
          height: 120,
          animation: "train-flight 5.5s cubic-bezier(0.4, 0.05, 0.35, 1) forwards",
        }}
      >
        {puffs.map((p) => {
          const age = (Date.now() - p.life) / 3500;
          const size = p.size + age * 80;
          return (
            <div
              key={p.id}
              style={{
                position: "absolute",
                left: p.x - size / 2,
                top: -age * 60 - 20,
                width: size,
                height: size,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(240,240,245,0.85) 0%, rgba(210,210,220,0.4) 50%, transparent 100%)",
                opacity: (1 - age) * 0.9,
                filter: "blur(3px)",
              }}
            />
          );
        })}
      </div>

      {/* Train — flies across with 3D perspective */}
      <div
        className="absolute"
        style={{
          top: "42%",
          left: 0,
          transformStyle: "preserve-3d",
          animation: "train-flight 5.5s cubic-bezier(0.4, 0.05, 0.35, 1) forwards",
        }}
      >
        <div
          style={{
            transformStyle: "preserve-3d",
            animation: "train-perspective 5.5s ease-in-out forwards",
          }}
        >
          <BigTrainSvg />
        </div>
      </div>

      {/* Whistle flash — brief bright glow near the front */}
      <div
        className="absolute"
        style={{
          top: "45%",
          left: 0,
          width: 200,
          height: 200,
          background: "radial-gradient(circle, rgba(244,217,168,0.4) 0%, transparent 60%)",
          animation: "train-flight 5.5s cubic-bezier(0.4, 0.05, 0.35, 1) forwards, whistle-flash 5.5s ease-out forwards",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      <style>{`
        @keyframes train-flight {
          0% { transform: translateX(-45vw); }
          15% { transform: translateX(-25vw); }
          50% { transform: translateX(30vw); }
          85% { transform: translateX(90vw); }
          100% { transform: translateX(145vw); }
        }
        @keyframes train-perspective {
          0% {
            transform: translateZ(-500px) rotateY(40deg) scale(0.4);
            opacity: 0;
            filter: blur(3px);
          }
          15% {
            opacity: 1;
            filter: blur(1px);
          }
          40% {
            transform: translateZ(100px) rotateY(0deg) scale(1.2);
            filter: blur(0);
          }
          55% {
            transform: translateZ(300px) rotateY(-5deg) scale(1.5);
          }
          75% {
            transform: translateZ(100px) rotateY(-15deg) scale(1.1);
            opacity: 1;
          }
          100% {
            transform: translateZ(-300px) rotateY(-35deg) scale(0.5);
            opacity: 0;
            filter: blur(3px);
          }
        }
        @keyframes streak-move {
          from { transform: translateX(0); }
          to { transform: translateX(-30%); }
        }
        @keyframes streak-fade {
          0%, 85% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes whistle-flash {
          0%, 100% { opacity: 0; }
          45%, 60% { opacity: 1; }
        }
        @keyframes delivery-wheel-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

function BigTrainSvg() {
  const red = "#8b1a1a";
  const redDark = "#5a0f0f";
  const gold = "#b8956f";
  const black = "#0f0a06";

  return (
    <svg
      width="440"
      height="150"
      viewBox="0 0 260 90"
      style={{
        filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.7)) drop-shadow(0 0 20px rgba(184,149,111,0.25))",
      }}
    >
      {/* Coal tender */}
      <rect x="10" y="45" width="60" height="30" fill={red} rx="1" />
      <rect x="10" y="45" width="60" height="4" fill={gold} opacity="0.7" />
      <rect x="14" y="52" width="52" height="18" fill={redDark} rx="1" />
      <path d="M 18 52 Q 28 46, 40 52 Q 52 47, 62 52 L 62 55 L 18 55 Z" fill="#1a0f08" />
      <rect x="68" y="63" width="8" height="4" fill="#3a2818" />

      {/* Cab */}
      <rect x="76" y="30" width="46" height="45" fill={red} rx="2" />
      <rect x="72" y="28" width="54" height="5" fill={redDark} rx="1" />
      <rect x="84" y="40" width="14" height="14" fill="#1a2838" rx="1" />
      <rect x="104" y="40" width="14" height="30" fill={redDark} rx="1" />
      <rect x="106" y="42" width="10" height="16" fill="#1a2838" rx="1" />
      <rect x="76" y="70" width="46" height="2" fill={gold} opacity="0.7" />

      {/* Boiler */}
      <rect x="118" y="38" width="90" height="38" fill={red} rx="2" />
      <rect x="118" y="42" width="90" height="1.5" fill={gold} opacity="0.6" />
      <rect x="118" y="56" width="90" height="1.5" fill={gold} opacity="0.6" />
      <rect x="118" y="70" width="90" height="1.5" fill={gold} opacity="0.6" />
      <circle cx="208" cy="57" r="19" fill={redDark} />
      <circle cx="208" cy="57" r="15" fill={red} />

      {/* Headlamp (brighter for the dramatic flight) */}
      <circle cx="220" cy="57" r="10" fill="#f4d9a8" opacity="0.4" />
      <circle cx="220" cy="57" r="6" fill="#fff2c4" />
      <circle cx="220" cy="57" r="3" fill="#ffffff" />

      {/* Number plate */}
      <circle cx="208" cy="57" r="7" fill={gold} />
      <text x="208" y="60" textAnchor="middle" fill={black} fontSize="7" fontWeight="bold" fontFamily="Georgia">
        5972
      </text>

      {/* Steam dome + smokestack */}
      <rect x="132" y="30" width="14" height="10" fill={gold} rx="2" />
      <ellipse cx="139" cy="30" rx="7" ry="3" fill={gold} />
      <rect x="160" y="20" width="16" height="22" fill={black} rx="1" />
      <ellipse cx="168" cy="20" rx="10" ry="3.5" fill={black} />
      <ellipse cx="168" cy="20" rx="7" ry="2" fill="#3a2818" />
      <rect x="152" y="28" width="4" height="10" fill={gold} rx="1" />

      {/* Cowcatcher */}
      <path d="M 224 70 L 240 78 L 226 80 L 218 78 Z" fill={black} />

      {/* Wheels — spin fast */}
      <g>
        <circle cx="22" cy="80" r="6" fill={black} />
        <line x1="22" y1="74" x2="22" y2="86" stroke={gold} strokeWidth="1" style={{ transformOrigin: "22px 80px", animation: "delivery-wheel-spin 0.25s linear infinite" }} />
        <circle cx="58" cy="80" r="6" fill={black} />
        <line x1="58" y1="74" x2="58" y2="86" stroke={gold} strokeWidth="1" style={{ transformOrigin: "58px 80px", animation: "delivery-wheel-spin 0.25s linear infinite" }} />
        <circle cx="98" cy="80" r="7" fill={black} />
        <line x1="98" y1="73" x2="98" y2="87" stroke={gold} strokeWidth="1.2" style={{ transformOrigin: "98px 80px", animation: "delivery-wheel-spin 0.22s linear infinite" }} />

        <circle cx="140" cy="78" r="10" fill={black} />
        <line x1="140" y1="68" x2="140" y2="88" stroke={gold} strokeWidth="1.5" style={{ transformOrigin: "140px 78px", animation: "delivery-wheel-spin 0.2s linear infinite" }} />
        <circle cx="175" cy="78" r="10" fill={black} />
        <line x1="175" y1="68" x2="175" y2="88" stroke={gold} strokeWidth="1.5" style={{ transformOrigin: "175px 78px", animation: "delivery-wheel-spin 0.2s linear infinite" }} />
        <circle cx="210" cy="78" r="10" fill={black} />
        <line x1="210" y1="68" x2="210" y2="88" stroke={gold} strokeWidth="1.5" style={{ transformOrigin: "210px 78px", animation: "delivery-wheel-spin 0.2s linear infinite" }} />

        <rect x="138" y="77" width="74" height="2" fill={gold} opacity="0.85" />
      </g>
    </svg>
  );
}
