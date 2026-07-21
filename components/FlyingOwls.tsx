"use client";

import { useEffect, useState } from "react";

type Owl = {
  id: number;
  top: number;
  duration: number;
  size: number;
  direction: 1 | -1;
};

export default function FlyingOwls() {
  const [owls, setOwls] = useState<Owl[]>([]);

  useEffect(() => {
    let idCounter = 0;

    const spawn = () => {
      const owl: Owl = {
        id: idCounter++,
        top: 8 + Math.random() * 55,
        duration: 12 + Math.random() * 6,
        size: 70 + Math.random() * 40,
        direction: Math.random() > 0.5 ? 1 : -1,
      };
      setOwls((prev) => [...prev, owl]);
      setTimeout(() => {
        setOwls((prev) => prev.filter((o) => o.id !== owl.id));
      }, owl.duration * 1000 + 500);
    };

    // Spawn one immediately so it's visible on load
    spawn();
    // Spawn another shortly after
    const kickoff = setTimeout(() => spawn(), 4000);
    // Then a steady cadence
    const interval = setInterval(() => spawn(), 9000);

    return () => {
      clearTimeout(kickoff);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[40] overflow-hidden" aria-hidden>
      {owls.map((owl) => (
        <div
          key={owl.id}
          style={{
            position: "absolute",
            top: `${owl.top}%`,
            left: owl.direction === 1 ? "-15%" : "auto",
            right: owl.direction === -1 ? "-15%" : "auto",
            width: owl.size,
            height: owl.size * 0.55,
            animation: `owl-fly-${owl.direction === 1 ? "right" : "left"} ${owl.duration}s linear forwards`,
            opacity: 0.85,
            filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.7)) drop-shadow(0 0 8px rgba(184,149,111,0.15))",
          }}
        >
          <OwlSvg flipped={owl.direction === -1} />
        </div>
      ))}
      <style>{`
        @keyframes owl-fly-right {
          from { transform: translateX(0) translateY(0); }
          25% { transform: translateX(30vw) translateY(-18px); }
          50% { transform: translateX(60vw) translateY(12px); }
          75% { transform: translateX(90vw) translateY(-14px); }
          to { transform: translateX(130vw) translateY(0); }
        }
        @keyframes owl-fly-left {
          from { transform: translateX(0) translateY(0); }
          25% { transform: translateX(-30vw) translateY(-18px); }
          50% { transform: translateX(-60vw) translateY(12px); }
          75% { transform: translateX(-90vw) translateY(-14px); }
          to { transform: translateX(-130vw) translateY(0); }
        }
        @keyframes owl-flap {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes owl-wing-flap {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.35); }
        }
      `}</style>
    </div>
  );
}

function OwlSvg({ flipped }: { flipped: boolean }) {
  // Silhouette rendered in warm gold-tinted brown so it's visible on the dark background.
  const body = "#5a4a38";
  const wing = "#3d3025";
  const eye = "#f4d9a8";

  return (
    <svg
      viewBox="0 0 64 36"
      preserveAspectRatio="xMidYMid meet"
      style={{
        width: "100%",
        height: "100%",
        transform: flipped ? "scaleX(-1)" : undefined,
        animation: "owl-flap 0.45s ease-in-out infinite",
      }}
    >
      {/* Tail */}
      <path d="M 28 22 L 32 30 L 36 22 Z" fill={wing} />
      {/* Body */}
      <ellipse cx="32" cy="20" rx="8" ry="7" fill={body} />
      {/* Head */}
      <circle cx="32" cy="11" r="5.5" fill={body} />
      {/* Ear tufts */}
      <path d="M 28 6 L 27 2 L 30 6 Z" fill={body} />
      <path d="M 36 6 L 37 2 L 34 6 Z" fill={body} />
      {/* Eyes */}
      <circle cx="30" cy="11" r="1" fill={eye} />
      <circle cx="34" cy="11" r="1" fill={eye} />
      {/* Beak */}
      <path d="M 31.5 13 L 32.5 13 L 32 15 Z" fill="#d97706" />
      {/* Left wing (flapping) */}
      <path
        d="M 26 18 Q 8 6, 2 18 Q 14 20, 26 22 Z"
        fill={wing}
        style={{
          transformBox: "fill-box",
          transformOrigin: "right center",
          animation: "owl-wing-flap 0.45s ease-in-out infinite",
        }}
      />
      {/* Right wing (flapping) */}
      <path
        d="M 38 18 Q 56 6, 62 18 Q 50 20, 38 22 Z"
        fill={wing}
        style={{
          transformBox: "fill-box",
          transformOrigin: "left center",
          animation: "owl-wing-flap 0.45s ease-in-out infinite",
        }}
      />
    </svg>
  );
}
