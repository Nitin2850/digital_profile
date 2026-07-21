"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import FloatingCandles from "./FloatingCandles";
import HogwartsBackdrop from "./HogwartsBackdrop";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Scene3D />
      </div>

      {/* Dark cinematic overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Hogwarts night sky: moon, stars, clouds, castle silhouette (above overlay for visibility) */}
      <div className="absolute inset-0 z-[1]">
        <HogwartsBackdrop />
      </div>

      {/* Mystical fog effect */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-50">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />
      </div>

      {/* Floating Great Hall candles */}
      <FloatingCandles />

      {/* Content */}
      <div className="relative z-[2] text-center px-6 max-w-5xl mx-auto">
        {/* Intro text - floating reveal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="mb-8"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-[#b8956f] font-mono mb-2 font-semibold opacity-70">
            In a world of AI and enterprise systems...
          </p>
        </motion.div>

        {/* Main title - dramatic reveal like HP intro */}
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="title-cinematic mb-4" style={{ textShadow: "0 0 60px rgba(184, 149, 111, 0.15), 0 30px 60px rgba(0,0,0,0.9)" }}>
            <span className="gradient-text">Nitin</span>
          </h1>
          <p className="subtitle-cinematic text-[#8b7d6b]">
            Generative AI Engineer • Backend Developer
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="w-32 h-px mx-auto mb-8 divider-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        />

        {/* Tagline - dramatic reveal */}
        <motion.p
          className="text-base md:text-lg mb-10 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{ color: "#a8a89a", textShadow: "0 0 20px rgba(0,0,0,0.8)" }}
        >
          Building enterprise-scale AI platforms, multi-agent systems, and cloud-native backends.
          <br />
          Turning <span style={{ color: "#b8956f" }}>complex problems into elegant solutions</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(
                new CustomEvent("summon-snitch", { detail: { targetId: "projects" } })
              );
            }}
            className="px-8 py-4 rounded-sm font-semibold text-white transition-all duration-300 border border-[#b8956f] hover:bg-[#b8956f]/10"
            style={{
              textShadow: "0 0 20px rgba(0,0,0,0.8)",
              boxShadow: "0 0 30px rgba(184, 149, 111, 0.1)",
            }}
          >
            Explore My Magic
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const rect = (e.currentTarget as HTMLAnchorElement).getBoundingClientRect();
              window.dispatchEvent(
                new CustomEvent("summon-owl", {
                  detail: {
                    fromX: rect.left + rect.width / 2,
                    fromY: rect.top + rect.height / 2,
                    targetId: "contact",
                  },
                })
              );
            }}
            className="px-8 py-4 rounded-sm font-semibold text-[#b8956f] transition-all duration-300 border border-[#b8956f]/30"
            style={{
              textShadow: "0 0 20px rgba(0,0,0,0.8)",
            }}
          >
            Send a Message
          </a>
        </motion.div>
      </div>
    </section>
  );
}
