"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import OpenSpellbook from "./OpenSpellbook";

const skillGroups = [
  {
    category: "Languages",
    icon: "⚡",
    skills: [
      { name: "Python", level: 92 },
      { name: "TypeScript / JavaScript", level: 82 },
      { name: "Golang", level: 70 },
      { name: "R", level: 65 },
      { name: "C / C++", level: 72 },
    ],
  },
  {
    category: "AI & Generative AI",
    icon: "🤖",
    skills: [
      { name: "Agentic AI Development", level: 88 },
      { name: "Multi-Agent Systems", level: 87 },
      { name: "LLM Orchestration", level: 88 },
      { name: "Azure OpenAI", level: 88 },
      { name: "RAG", level: 85 },
      { name: "Prompt Engineering", level: 85 },
      { name: "LLMOps", level: 78 },
    ],
  },
  {
    category: "Backend & Data",
    icon: "⚙️",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "Django / DRF", level: 82 },
      { name: "React.js", level: 80 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 75 },
      { name: "Apache NiFi", level: 82 },
      { name: "NATS JetStream", level: 80 },
      { name: "Azure Service Bus", level: 80 },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      { name: "Microsoft Azure", level: 88 },
      { name: "Azure Container Apps", level: 82 },
      { name: "Bicep (IaC)", level: 78 },
      { name: "Microsoft Entra ID", level: 75 },
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 78 },
      { name: "Google Cloud (GCP)", level: 78 },
      { name: "Jenkins / CI/CD", level: 80 },
      { name: "Linux / systemd", level: 82 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-[#c0bab0]">{name}</span>
        <span className="text-xs font-mono text-[#b8956f]">{level}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-sm overflow-hidden">
        <motion.div
          className="h-full rounded-sm"
          style={{
            background: "linear-gradient(90deg, #b8956f, #8b7355)",
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-40 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-20 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="order-2 md:order-1">
            <div className="h-px w-16 bg-gradient-to-r from-[#b8956f] to-transparent mb-6 opacity-50" />
            <p className="text-xs uppercase tracking-[0.3em] text-[#8b7d6b] font-mono mb-4 font-semibold">
              Chapter Two: Mastery
            </p>
            <h2 className="title-cinematic">
              Spells &amp; <span className="gradient-text">Incantations</span>
            </h2>
          </div>
          <motion.div
            className="order-1 md:order-2 justify-self-center scale-75 md:scale-100 origin-center"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <OpenSpellbook />
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              className="glass rounded-sm p-6 hover:scale-[1.02] transition-transform duration-300 dark-glow"
              style={{
                border: "1px solid rgba(184, 149, 111, 0.15)",
              }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
            >
              <div className="text-4xl mb-4">{group.icon}</div>
              <h3 className="text-sm uppercase tracking-wider font-semibold text-[#b8956f] mb-5">
                {group.category}
              </h3>
              {group.skills.map((skill, si) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={gi * 0.1 + si * 0.08} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
