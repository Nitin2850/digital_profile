"use client";

const CANDLES = [
  { left: "8%", top: "18%", scale: 1.0, delay: 0, floatDur: 6 },
  { left: "18%", top: "35%", scale: 0.8, delay: 1.5, floatDur: 7 },
  { left: "12%", top: "62%", scale: 1.1, delay: 0.8, floatDur: 5.5 },
  { left: "82%", top: "22%", scale: 0.9, delay: 2, floatDur: 6.5 },
  { left: "88%", top: "48%", scale: 1.0, delay: 0.4, floatDur: 7.5 },
  { left: "76%", top: "70%", scale: 0.85, delay: 1.2, floatDur: 6 },
  { left: "30%", top: "12%", scale: 0.7, delay: 2.3, floatDur: 8 },
  { left: "68%", top: "10%", scale: 0.75, delay: 0.6, floatDur: 7 },
];

export default function FloatingCandles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      {CANDLES.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: c.left,
            top: c.top,
            transform: `scale(${c.scale})`,
            transformOrigin: "center bottom",
            opacity: 0.75,
          }}
        >
          <div
            style={{
              animation: `candle-float ${c.floatDur}s ease-in-out ${c.delay}s infinite`,
            }}
          >
            <Candle delay={c.delay} />
          </div>
        </div>
      ))}
      <style>{`
        @keyframes candle-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes flame-flicker {
          0%, 100% { transform: scale(1) translateY(0); opacity: 0.95; }
          25% { transform: scale(1.08, 0.95) translateY(-1px); opacity: 1; }
          50% { transform: scale(0.94, 1.06) translateY(1px); opacity: 0.85; }
          75% { transform: scale(1.03, 0.98) translateY(-1px); opacity: 0.98; }
        }
        @keyframes flame-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}

function Candle({ delay }: { delay: number }) {
  return (
    <div style={{ position: "relative", width: 14, height: 60 }}>
      {/* Flame glow (ambient) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -18,
          width: 40,
          height: 40,
          transform: "translateX(-50%)",
          background: "radial-gradient(circle, rgba(255,190,100,0.55) 0%, rgba(184,149,111,0.15) 40%, transparent 70%)",
          animation: `flame-glow 2s ease-in-out ${delay}s infinite`,
          borderRadius: "50%",
        }}
      />
      {/* Flame */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -10,
          width: 6,
          height: 12,
          transform: "translateX(-50%)",
          background: "radial-gradient(ellipse at 50% 70%, #fff2c4 0%, #ffb75e 45%, #d97706 90%)",
          borderRadius: "50% 50% 40% 40% / 70% 70% 30% 30%",
          animation: `flame-flicker 0.35s ease-in-out ${delay}s infinite`,
          boxShadow: "0 0 8px rgba(255,183,94,0.6)",
        }}
      />
      {/* Wick */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 2,
          width: 1,
          height: 3,
          transform: "translateX(-50%)",
          background: "#1a0f08",
        }}
      />
      {/* Candle body */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 4,
          width: 14,
          height: 50,
          background: "linear-gradient(180deg, #e8dcc4 0%, #c9b896 60%, #8a7659 100%)",
          borderRadius: "2px 2px 3px 3px",
          boxShadow: "inset -2px 0 3px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.5)",
        }}
      />
      {/* Wax drip */}
      <div
        style={{
          position: "absolute",
          left: 2,
          top: 8,
          width: 2,
          height: 10,
          background: "rgba(255,240,210,0.4)",
          borderRadius: "0 0 50% 50%",
        }}
      />
    </div>
  );
}
