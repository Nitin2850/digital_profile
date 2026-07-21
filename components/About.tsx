"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import SortingHat from "./SortingHat";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-40 px-6 max-w-6xl mx-auto relative">
      <motion.div
        className="mb-20"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="h-px w-16 bg-gradient-to-r from-[#b8956f] to-transparent mb-6 opacity-50" />
        <p className="text-xs uppercase tracking-[0.3em] text-[#8b7d6b] font-mono mb-4 font-semibold">
          Chapter One: Origins
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-20 items-center">
        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1 }}
          className="flex flex-col items-center gap-8"
        >
          {/* Sorting Hat above the portrait */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <SortingHat />
          </motion.div>

          <div className="relative w-64 h-80 md:w-72 md:h-96">
            {/* Dark frame */}
            <div
              className="absolute inset-0 rounded-sm border-2 glass-gold"
              style={{
                boxShadow: "0 0 50px rgba(0,0,0,0.8), inset 0 0 30px rgba(184, 149, 111, 0.05)",
              }}
            />
            <div className="absolute inset-4 rounded-sm glass flex items-center justify-center overflow-hidden bg-black/60">
              <Image
                src="/nitin.jpg"
                alt="Nitin"
                width={300}
                height={400}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            {/* Subtle corner accents */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#b8956f]/40" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#b8956f]/40" />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="title-cinematic mb-8">
            Generative AI Engineer &<br />
            <span className="gradient-text">Backend Alchemist</span>
          </h2>

          <div className="space-y-6 mb-8">
            <p className="text-base leading-relaxed opacity-80" style={{ color: "#c0bab0" }}>
              From Lovely Professional University (B.Tech, CGPA 9.2/10), I've spent the last 3+ years building enterprise-scale AI platforms, multi-agent systems, and cloud-native backends that solve real-world problems.
            </p>
            <p className="text-base leading-relaxed opacity-80" style={{ color: "#c0bab0" }}>
              Currently at Arkin Software Technologies, architecting advanced Generative AI systems for Microsoft Dynamics 365. I specialize in building resilient multi-agent workflows, RAG-powered semantic search systems, and enterprise automation solutions using Azure OpenAI and distributed cloud infrastructure.
            </p>
            <p className="text-base leading-relaxed opacity-80" style={{ color: "#c0bab0" }}>
              I turn complexity into elegance—whether it's designing phase-driven AI orchestration pipelines, optimizing data ingestion systems processing TBs of medical imagery, or implementing human-in-the-loop governance for enterprise AI systems.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: "3+", label: "Years Exp." },
              { value: "5+", label: "Languages" },
              { value: "∞", label: "Ambition" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass-gold rounded-sm p-4 text-center dark-glow"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                style={{
                  border: "1px solid rgba(184, 149, 111, 0.2)",
                }}
              >
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-[#8b7d6b] mt-1 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
