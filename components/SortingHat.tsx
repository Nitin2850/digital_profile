"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const QUOTES = [
  "Hmm... difficult. Very difficult.",
  "Plenty of courage, I see. Not a bad mind, either.",
  "There's talent, oh yes... and a thirst to prove yourself.",
  "Ah, right then... if you're sure... better be — Developer!",
];

export default function SortingHat() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    const speak = () => {
      setMouthOpen(true);
      setTimeout(() => setMouthOpen(false), 2600);
    };
    speak();
    const id = setInterval(() => {
      setQuoteIndex((i) => (i + 1) % QUOTES.length);
      speak();
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const isFinal = QUOTES[quoteIndex].includes("Developer");

  return (
    <div className="relative w-full flex flex-col items-center justify-end pointer-events-none select-none">
      {/* Quote bubble */}
      <motion.div
        key={quoteIndex}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-3 px-4 py-2 text-center max-w-[280px]"
      >
        <p
          className={`font-serif italic leading-snug ${
            isFinal ? "text-[#d4a574] text-sm font-bold tracking-wider" : "text-[#c0bab0] text-xs"
          }`}
          style={{
            textShadow: isFinal
              ? "0 0 16px rgba(212, 165, 116, 0.6), 0 0 32px rgba(212, 165, 116, 0.3)"
              : "0 0 10px rgba(0,0,0,0.9)",
          }}
        >
          &ldquo;{QUOTES[quoteIndex]}&rdquo;
        </p>
      </motion.div>

      {/* Ember sparks */}
      <div className="absolute inset-x-0 top-8 h-32 pointer-events-none overflow-visible">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#f4c987]"
            style={{
              left: `${30 + i * 8}%`,
              boxShadow: "0 0 6px #f4c987, 0 0 12px #b8956f",
            }}
            animate={{
              y: [40, -60],
              opacity: [0, 1, 0],
              x: [0, (i % 2 === 0 ? 1 : -1) * 12],
            }}
            transition={{
              duration: 2.4 + (i % 3) * 0.6,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      {/* Warm glow behind hat */}
      <div
        className="absolute bottom-0 w-64 h-40 rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(212, 165, 116, 0.5) 0%, transparent 70%)",
        }}
      />

      {/* Hat - swaying gently as if alive */}
      <motion.div
        animate={{
          rotate: [-2, 2, -2],
          y: [0, -3, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "50% 90%" }}
      >
        <svg
          width="220"
          height="240"
          viewBox="0 0 220 240"
          className="drop-shadow-2xl"
          style={{
            filter: "drop-shadow(0 20px 25px rgba(0,0,0,0.9))",
          }}
        >
          <defs>
            {/* Weathered brown leather gradient */}
            <linearGradient id="hatBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5c4028" />
              <stop offset="35%" stopColor="#4a3220" />
              <stop offset="65%" stopColor="#3a2618" />
              <stop offset="100%" stopColor="#2a1a10" />
            </linearGradient>
            <linearGradient id="hatShadow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2a1a10" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="brimGrad" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#5a3d24" />
              <stop offset="70%" stopColor="#3a2618" />
              <stop offset="100%" stopColor="#1a0f08" />
            </radialGradient>
            <linearGradient id="mouthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1a0800" />
              <stop offset="50%" stopColor="#000" />
              <stop offset="100%" stopColor="#2a0a00" />
            </linearGradient>
            <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
              <feDisplacementMap in="SourceGraphic" scale="1.5" />
            </filter>
          </defs>

          {/* Base shadow puddle */}
          <ellipse cx="110" cy="228" rx="80" ry="6" fill="#000" opacity="0.6" />

          {/* Hat body - crooked, slouched wizard hat */}
          <path
            d="M 110 15
               C 118 30, 128 55, 135 85
               C 142 115, 155 155, 175 185
               C 165 195, 145 200, 110 200
               C 75 200, 55 195, 45 185
               C 65 155, 78 115, 85 85
               C 92 55, 102 30, 110 15 Z"
            fill="url(#hatBody)"
            stroke="#1a0f08"
            strokeWidth="1"
          />

          {/* Fold/crease near tip - hat leaning right */}
          <path
            d="M 110 15
               C 115 28, 122 48, 128 75
               C 132 88, 128 92, 118 88
               C 114 78, 111 55, 110 30 Z"
            fill="url(#hatShadow)"
            opacity="0.6"
          />

          {/* Deep vertical creases (worn leather) */}
          <path
            d="M 95 60 Q 90 110 70 175"
            stroke="#1a0f08"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M 125 55 Q 135 110 155 180"
            stroke="#1a0f08"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M 110 40 Q 108 110 105 195"
            stroke="#1a0f08"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />

          {/* Patches/stitching */}
          <path
            d="M 65 165 L 82 168 L 80 178 L 63 175 Z"
            fill="#3a2618"
            stroke="#1a0f08"
            strokeWidth="0.5"
            opacity="0.9"
          />
          <path
            d="M 63 168 L 82 175"
            stroke="#8b6f47"
            strokeWidth="0.4"
            strokeDasharray="1.5,1.5"
            opacity="0.6"
          />
          <path
            d="M 140 130 L 155 128 L 156 140 L 141 142 Z"
            fill="#3a2618"
            stroke="#1a0f08"
            strokeWidth="0.5"
            opacity="0.8"
          />
          <path
            d="M 140 130 L 156 140"
            stroke="#8b6f47"
            strokeWidth="0.4"
            strokeDasharray="1.5,1.5"
            opacity="0.6"
          />

          {/* Highlight sheen on left side */}
          <path
            d="M 90 40 C 88 80, 82 130, 68 180"
            stroke="#7a5a3a"
            strokeWidth="2"
            fill="none"
            opacity="0.35"
            strokeLinecap="round"
          />

          {/* The FACE - eyes as brow furrows */}
          {/* Left eye - deep-set fold */}
          <path
            d="M 78 128 Q 88 122 98 130"
            stroke="#0a0503"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 80 130 Q 88 126 96 132"
            stroke="#1a0f08"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />
          {/* Eye highlight (glimmer of life) */}
          <ellipse cx="87" cy="128" rx="0.8" ry="0.8" fill="#d4a574" opacity="0.7" />

          {/* Right eye */}
          <path
            d="M 122 128 Q 132 122 142 130"
            stroke="#0a0503"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 124 130 Q 132 126 140 132"
            stroke="#1a0f08"
            strokeWidth="1.2"
            fill="none"
            opacity="0.7"
          />
          <ellipse cx="133" cy="128" rx="0.8" ry="0.8" fill="#d4a574" opacity="0.7" />

          {/* Brow ridge */}
          <path
            d="M 72 122 Q 110 118 148 122"
            stroke="#1a0f08"
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />

          {/* The MOUTH - the iconic tear/rip that speaks */}
          <motion.path
            animate={{
              d: mouthOpen
                ? "M 78 165 Q 90 178 110 180 Q 130 178 142 165 Q 130 172 110 173 Q 90 172 78 165 Z"
                : "M 78 165 Q 110 170 142 165 Q 110 168 78 165 Z",
            }}
            transition={{ duration: 0.3 }}
            fill="url(#mouthGrad)"
            stroke="#0a0503"
            strokeWidth="1.2"
          />
          {/* Mouth teeth-like inner shadow when open */}
          {mouthOpen && (
            <motion.ellipse
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              cx="110"
              cy="172"
              rx="28"
              ry="4"
              fill="#000"
            />
          )}

          {/* Brim - the wide floppy bottom */}
          <ellipse cx="110" cy="200" rx="88" ry="14" fill="url(#brimGrad)" />
          <ellipse
            cx="110"
            cy="198"
            rx="88"
            ry="6"
            fill="#1a0f08"
            opacity="0.5"
          />
          {/* Brim underside highlight */}
          <path
            d="M 25 200 Q 110 218 195 200"
            stroke="#5a3d24"
            strokeWidth="1"
            fill="none"
            opacity="0.4"
          />

          {/* Small tip curl */}
          <circle cx="110" cy="15" r="3" fill="#3a2618" stroke="#1a0f08" strokeWidth="0.5" />
        </svg>
      </motion.div>

      {/* Chapter label */}
      <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-[#8b7d6b] font-mono opacity-60">
        The Sorting
      </p>
    </div>
  );
}
