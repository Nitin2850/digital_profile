"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Page = {
  chapter: string;
  category: string;
  spells: string[];
};

const pages: Page[] = [
  {
    chapter: "II",
    category: "Programming",
    spells: ["Python", "TypeScript", "C++", "Bash / Shell"],
  },
  {
    chapter: "III",
    category: "AI & Generative AI",
    spells: ["Multi-Agent Systems", "LLM Integration", "RAG & Semantic Search", "Azure OpenAI"],
  },
  {
    chapter: "IV",
    category: "Backend & Frameworks",
    spells: ["FastAPI", "Django", "Node.js / Express", "PostgreSQL"],
  },
  {
    chapter: "V",
    category: "Cloud & DevOps",
    spells: ["Azure", "Docker & Kubernetes", "Google Cloud", "CI/CD & Jenkins"],
  },
];

// Roman numeral pages that "reveal" as the book progresses
const pageNumbers = ["ccxviii", "ccxix", "ccxx", "ccxxi"];

export default function OpenSpellbook() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % pages.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const page = pages[current];
  const pageNum = pageNumbers[current];

  return (
    <div
      className="relative"
      style={{
        width: 340,
        height: 240,
        perspective: 1600,
        filter:
          "drop-shadow(0 20px 30px rgba(0,0,0,0.7)) drop-shadow(0 0 30px rgba(184, 149, 111, 0.25))",
      }}
      aria-hidden
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          animation: "os-hover 4.5s ease-in-out infinite",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Book base — leather covers, spine, page stack */}
        <BookBase />

        {/* Left page — swapped in sync with right page (via key) */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            width: 148,
            height: 200,
            perspective: 1200,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`L-${current}`}
              initial={{ rotateY: -75, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -60, opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.4, 0.05, 0.4, 1], delay: 0.15 }}
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                width: "100%",
                height: "100%",
              }}
            >
              <LeftPageContent page={page} pageNum={pageNum} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right page — the physical page turning over the spine */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 172,
            width: 148,
            height: 200,
            perspective: 1200,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`R-${current}`}
              initial={{ rotateY: 0, opacity: 1 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -170, opacity: 0.2 }}
              transition={{ duration: 1, ease: [0.4, 0.05, 0.4, 1] }}
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                width: "100%",
                height: "100%",
                boxShadow: "-2px 0 8px rgba(0,0,0,0.25)",
              }}
            >
              <RightPageContent page={page} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        @keyframes os-hover {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes os-glow-pulse {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

function BookBase() {
  return (
    <svg width="340" height="240" viewBox="0 0 340 240" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="os-leather" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5a3d24" />
          <stop offset="50%" stopColor="#3a2618" />
          <stop offset="100%" stopColor="#1a0f08" />
        </linearGradient>
        <linearGradient id="os-page-base" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8d4a8" />
          <stop offset="100%" stopColor="#c9a875" />
        </linearGradient>
      </defs>

      {/* Left cover */}
      <rect x="4" y="10" width="164" height="220" rx="3" fill="url(#os-leather)" />
      <rect x="14" y="20" width="144" height="200" fill="none" stroke="#8b6f47" strokeWidth="1" opacity="0.4" />

      {/* Right cover */}
      <rect x="172" y="10" width="164" height="220" rx="3" fill="url(#os-leather)" />
      <rect x="182" y="20" width="144" height="200" fill="none" stroke="#8b6f47" strokeWidth="1" opacity="0.4" />

      {/* Page stack (yellowed cream) */}
      <rect x="18" y="20" width="304" height="200" rx="2" fill="url(#os-page-base)" opacity="0.95" />

      {/* Spine (center) */}
      <rect x="166" y="16" width="8" height="208" fill="#1a0f08" />
      <rect x="168" y="16" width="4" height="208" fill="#3a2618" />

      {/* Edge shadow along spine */}
      <rect x="164" y="20" width="4" height="200" fill="black" opacity="0.25" />
      <rect x="172" y="20" width="4" height="200" fill="black" opacity="0.25" />
    </svg>
  );
}

function LeftPageContent({ page, pageNum }: { page: Page; pageNum: string }) {
  return (
    <svg width="148" height="200" viewBox="0 0 148 200" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="os-page-inner" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4e4c1" />
          <stop offset="100%" stopColor="#c9a875" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="148" height="200" fill="url(#os-page-inner)" opacity="0.85" />

      {/* Category header — italic calligraphy */}
      <text
        x="74"
        y="30"
        textAnchor="middle"
        fill="#3a2618"
        fontFamily="Georgia, serif"
        fontSize="11"
        fontStyle="italic"
        fontWeight="bold"
      >
        ~ {page.category} ~
      </text>
      <line x1="30" y1="38" x2="118" y2="38" stroke="#8b6f47" strokeWidth="0.7" />

      {/* Illuminated initial — first letter of category, oversized */}
      <text
        x="74"
        y="98"
        textAnchor="middle"
        fill="#8b6f47"
        fontFamily="Georgia, serif"
        fontSize="52"
        fontStyle="italic"
        opacity="0.35"
      >
        {page.category.charAt(0)}
      </text>

      {/* Rune / spell-line decoration */}
      {[...Array(6)].map((_, i) => (
        <line
          key={i}
          x1="20"
          y1={120 + i * 12}
          x2="128"
          y2={120 + i * 12}
          stroke="#8b6f47"
          strokeWidth="0.55"
          opacity="0.55"
        />
      ))}

      {/* Small decorative rune */}
      <g transform="translate(74, 175)">
        <circle cx="0" cy="0" r="6" fill="none" stroke="#b8956f" strokeWidth="0.9" opacity="0.7" />
        <path d="M -5 0 L 5 0 M 0 -5 L 0 5" stroke="#b8956f" strokeWidth="0.9" opacity="0.7" />
      </g>

      {/* Page number */}
      <text
        x="74"
        y="195"
        textAnchor="middle"
        fill="#8b6f47"
        fontFamily="Georgia, serif"
        fontSize="8"
        fontStyle="italic"
        opacity="0.7"
      >
        — page {pageNum} —
      </text>
    </svg>
  );
}

function RightPageContent({ page }: { page: Page }) {
  return (
    <svg width="148" height="200" viewBox="0 0 148 200" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="os-page-inner-r" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4e4c1" />
          <stop offset="100%" stopColor="#c9a875" />
        </linearGradient>
        <radialGradient id="os-glow-r" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#f4c987" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#b8956f" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#b8956f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="148" height="200" fill="url(#os-page-inner-r)" opacity="0.9" />

      {/* Glow behind spells */}
      <ellipse cx="74" cy="115" rx="70" ry="60" fill="url(#os-glow-r)">
        <animate attributeName="opacity" values="0.55;1;0.55" dur="3.2s" repeatCount="indefinite" />
      </ellipse>

      {/* Chapter heading */}
      <text
        x="74"
        y="30"
        textAnchor="middle"
        fill="#3a2618"
        fontFamily="Georgia, serif"
        fontSize="13"
        fontStyle="italic"
        fontWeight="bold"
      >
        ~ Chapter {page.chapter} ~
      </text>
      <line x1="30" y1="38" x2="118" y2="38" stroke="#8b6f47" strokeWidth="0.8" />

      {/* Spells */}
      {page.spells.map((spell, i) => (
        <text
          key={spell}
          x="74"
          y={68 + i * 22}
          textAnchor="middle"
          fill="#3a2618"
          fontFamily="Georgia, serif"
          fontSize="11.5"
          fontStyle="italic"
          style={{ filter: "drop-shadow(0 0 3px rgba(212, 165, 116, 0.75))" }}
        >
          ✦ {spell}
        </text>
      ))}

      {/* Decorative rune */}
      <g transform="translate(74, 178)">
        <circle cx="0" cy="0" r="6" fill="none" stroke="#b8956f" strokeWidth="0.9" />
        <path d="M -5 0 L 5 0 M 0 -5 L 0 5" stroke="#b8956f" strokeWidth="0.9" />
      </g>
    </svg>
  );
}
