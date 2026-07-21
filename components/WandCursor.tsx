"use client";

import { useEffect, useRef, useState } from "react";

type Sparkle = { id: number; x: number; y: number; size: number; life: number; hue: number };

export default function WandCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [visible, setVisible] = useState(false);
  const [angle, setAngle] = useState(135); // pointing down-right by default
  const idRef = useRef(0);
  const lastEmit = useRef(0);
  const lastPos = useRef({ x: -100, y: -100, t: 0 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.style.cursor = "none";
    setVisible(true);

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const dist = Math.hypot(dx, dy);

      setPos({ x: e.clientX, y: e.clientY });

      // Rotate wand to point in direction of motion (only when moving meaningfully)
      if (dist > 3) {
        // atan2 gives the direction; wand SVG is drawn with tip at (2,2), handle at (30,30)
        // meaning it points from bottom-right to top-left along a 225° angle.
        // We want the tip to lead the direction of travel.
        const theta = (Math.atan2(dy, dx) * 180) / Math.PI;
        // Wand's native "tip forward" angle is -45° (up-left). Offset so tip points to motion.
        setAngle(theta + 135);
      }

      lastPos.current = { x: e.clientX, y: e.clientY, t: now };

      // Emit sparkles from the tip (not from cursor point)
      if (now - lastEmit.current > 35 && dist > 1) {
        lastEmit.current = now;
        // Tip is 22px away from the anchor point in the -tip direction (rotated).
        const tipAngle = ((angle - 135) * Math.PI) / 180;
        // Actually just emit near the cursor point with a bias behind the motion for a trail feel
        const behindX = e.clientX - (dx / (dist || 1)) * 6;
        const behindY = e.clientY - (dy / (dist || 1)) * 6;
        const s: Sparkle = {
          id: idRef.current++,
          x: behindX + (Math.random() - 0.5) * 8,
          y: behindY + (Math.random() - 0.5) * 8,
          size: 1.5 + Math.random() * 3,
          life: Date.now(),
          hue: Math.random() > 0.7 ? 45 : 38, // occasional white-gold, mostly warm gold
        };
        setSparkles((prev) => [...prev.slice(-24), s]);
      }
    };

    const onClick = (e: MouseEvent) => {
      // Bigger, more magical burst
      const count = 16;
      const burst: Sparkle[] = Array.from({ length: count }, (_, i) => {
        const theta = (i / count) * Math.PI * 2;
        const r = 8 + Math.random() * 30;
        return {
          id: idRef.current++,
          x: e.clientX + Math.cos(theta) * r,
          y: e.clientY + Math.sin(theta) * r,
          size: 2 + Math.random() * 5,
          life: Date.now(),
          hue: Math.random() > 0.5 ? 50 : 38,
        };
      });
      setSparkles((prev) => [...prev, ...burst].slice(-60));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const cleanup = setInterval(() => {
      const now = Date.now();
      setSparkles((prev) => prev.filter((s) => now - s.life < 1100));
    }, 200);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      clearInterval(cleanup);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      {/* Wand */}
      <div
        style={{
          position: "fixed",
          left: pos.x,
          top: pos.y,
          transform: `translate(-4px, -4px) rotate(${angle}deg)`,
          transformOrigin: "4px 4px",
          transition: "transform 90ms linear",
          willChange: "left, top, transform",
        }}
      >
        <RealisticWand />
      </div>

      {/* Sparkles */}
      {sparkles.map((s) => {
        const age = (Date.now() - s.life) / 1100;
        const scale = age < 0.15 ? age / 0.15 : 1 - (age - 0.15) * 0.7;
        return (
          <div
            key={s.id}
            style={{
              position: "fixed",
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              borderRadius: "50%",
              background:
                s.hue === 50
                  ? "radial-gradient(circle, #fff8dc 0%, #ffdd88 55%, transparent 100%)"
                  : "radial-gradient(circle, #f4d9a8 0%, #b8956f 60%, transparent 100%)",
              opacity: (1 - age) * 0.95,
              transform: `translate(-50%, -50%) scale(${scale})`,
              boxShadow:
                s.hue === 50
                  ? "0 0 8px rgba(255,240,180,0.9)"
                  : "0 0 6px rgba(244,217,168,0.7)",
            }}
          />
        );
      })}
    </div>
  );
}

function RealisticWand() {
  // Wand is drawn along a diagonal — tip near top-left, handle at bottom-right.
  // The anchor for rotation is at (4, 4), positioned at the tip.
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" style={{ overflow: "visible" }}>
      <defs>
        {/* Wood gradient — cherry/mahogany with darker heart */}
        <linearGradient id="wand-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a2818" />
          <stop offset="40%" stopColor="#6b3a1e" />
          <stop offset="70%" stopColor="#3a1e0e" />
          <stop offset="100%" stopColor="#1a0a04" />
        </linearGradient>

        {/* Handle gradient — darker, more polished */}
        <linearGradient id="wand-handle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a1608" />
          <stop offset="50%" stopColor="#4a2818" />
          <stop offset="100%" stopColor="#0f0703" />
        </linearGradient>

        {/* Tip glow (multi-stop for realism) */}
        <radialGradient id="wand-glow-inner" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="30%" stopColor="#fff2c4" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#ffb84d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#b8956f" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="wand-glow-outer" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#f4d9a8" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#b8956f" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#b8956f" stopOpacity="0" />
        </radialGradient>

        {/* Highlight streak along the wood */}
        <linearGradient id="wand-highlight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,220,180,0.6)" />
          <stop offset="50%" stopColor="rgba(255,220,180,0.15)" />
          <stop offset="100%" stopColor="rgba(255,220,180,0)" />
        </linearGradient>
      </defs>

      {/* Outer tip glow (soft ambient halo) */}
      <circle cx="4" cy="4" r="10" fill="url(#wand-glow-outer)">
        <animate attributeName="r" values="9;11;9" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="1.8s" repeatCount="indefinite" />
      </circle>

      {/* Tapered wand shaft — a polygon narrower at the tip */}
      <polygon
        points="3,5 5,3 30,28 28,30"
        fill="url(#wand-wood)"
      />

      {/* Highlight streak on top edge of shaft */}
      <polygon
        points="3.5,4.5 4.8,3.4 29.5,28 28.4,29.1"
        fill="url(#wand-highlight)"
        opacity="0.55"
      />

      {/* Wood grain lines running along the shaft */}
      <line x1="5" y1="6" x2="26" y2="27" stroke="#1a0a04" strokeWidth="0.35" opacity="0.55" />
      <line x1="6" y1="5" x2="27" y2="26" stroke="#1a0a04" strokeWidth="0.35" opacity="0.4" />
      <line x1="4.5" y1="7" x2="25.5" y2="28" stroke="#3a1e0e" strokeWidth="0.3" opacity="0.5" />

      {/* Knots (small darker spots) */}
      <ellipse cx="10" cy="10" rx="0.7" ry="0.4" fill="#1a0a04" opacity="0.7" transform="rotate(45 10 10)" />
      <ellipse cx="20" cy="20" rx="0.6" ry="0.35" fill="#1a0a04" opacity="0.6" transform="rotate(45 20 20)" />

      {/* Handle transition ring (metal band) */}
      <rect x="27" y="27" width="4" height="2" fill="#b8956f" transform="rotate(45 29 28)" />
      <rect x="27" y="27" width="4" height="0.6" fill="#f4d9a8" opacity="0.7" transform="rotate(45 29 28)" />

      {/* Carved handle — wider than shaft */}
      <polygon
        points="28,30 30,28 38,36 36,38"
        fill="url(#wand-handle)"
      />

      {/* Handle grip rings (carved bands) */}
      <line x1="30.5" y1="31.5" x2="32.5" y2="33.5" stroke="#0f0703" strokeWidth="0.6" />
      <line x1="32" y1="33" x2="34" y2="35" stroke="#0f0703" strokeWidth="0.6" />
      <line x1="33.5" y1="34.5" x2="35.5" y2="36.5" stroke="#0f0703" strokeWidth="0.6" />

      {/* Handle grip highlights */}
      <line x1="30.5" y1="31.5" x2="32.5" y2="33.5" stroke="#8b5a2e" strokeWidth="0.3" transform="translate(0.2, -0.2)" opacity="0.7" />
      <line x1="32" y1="33" x2="34" y2="35" stroke="#8b5a2e" strokeWidth="0.3" transform="translate(0.2, -0.2)" opacity="0.7" />

      {/* Pommel at the very end */}
      <circle cx="37" cy="37" r="2" fill="#0f0703" />
      <circle cx="36.3" cy="36.3" r="0.7" fill="#8b5a2e" opacity="0.6" />

      {/* Inner tip glow (bright core) */}
      <circle cx="4" cy="4" r="5" fill="url(#wand-glow-inner)">
        <animate attributeName="r" values="4.5;5.5;4.5" dur="1.4s" repeatCount="indefinite" />
      </circle>

      {/* Tip bright core */}
      <circle cx="4" cy="4" r="1.3" fill="#ffffff">
        <animate attributeName="opacity" values="0.85;1;0.85" dur="1.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
