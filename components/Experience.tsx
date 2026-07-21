"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import HogwartsExpress from "./HogwartsExpress";

const experiences = [
  {
    role: "GenAI Engineer",
    company: "Arkin Software Technologies",
    period: "Apr 2026 – Present",
    description: "Building enterprise-grade Multi-Agent AI Platform for Microsoft Dynamics 365. Architected shared RAG knowledge bases, stateful AI orchestration pipelines, and human-in-the-loop governance workflows. Integrated Azure OpenAI, Azure Service Bus, and PostgreSQL for production AI systems.",
    highlights: ["Multi-Agent AI", "RAG Architecture", "Azure OpenAI", "Enterprise Scale"],
  },
  {
    role: "Software Engineer I",
    company: "SigTuple Technologies",
    period: "Apr 2024 – Feb 2026",
    description: "Architected Apache NiFi data pipelines processing TB-scale medical imagery. Built report generation module reducing generation time by 35%. Implemented device setup automation and auto-restart orchestration frameworks improving uptime by 25%. Applied DDD principles across 5+ backend services.",
    highlights: ["Apache NiFi", "Cloud Pipelines", "Debian Packaging", "30% Reliability Gain"],
  },
  {
    role: "Software Development Engineer",
    company: "MountBlue Technologies",
    period: "Dec 2023 – Mar 2024",
    description: "Built full-featured Instagram clone with Django, PostgreSQL, and React. Designed normalized SQL schemas and optimized Django ORM queries, achieving 30% reduction in query execution time. Deployed for 1,000+ test users with messaging, likes, comments, and profile management.",
    highlights: ["Django", "PostgreSQL", "Full-Stack", "Query Optimization"],
  },
  {
    role: "B.Tech in Computer Science",
    company: "Lovely Professional University",
    period: "Aug 2020 – Jul 2024",
    description: "Graduated with honors (CGPA: 9.2/10). Dean's List (Top 10%). Specialized in Data Science, Python, Algorithms, and Object-Oriented Programming. Winner of Article Writing Competition.",
    highlights: ["CGPA 9.2", "Dean's List", "Data Science Focus", "Top 10%"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-40 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="h-px w-16 bg-gradient-to-r from-[#b8956f] to-transparent mb-6 opacity-50" />
          <p className="text-xs uppercase tracking-[0.3em] text-[#8b7d6b] font-mono mb-4 font-semibold">
            Chapter Four: Journey
          </p>
          <h2 className="title-cinematic mb-2">
            The <span className="gradient-text">Chronicles</span>
          </h2>
          <p className="text-xs uppercase tracking-[0.25em] text-[#8b7d6b] font-mono italic">
            Platform 9¾ · All aboard the Hogwarts Express
          </p>
        </motion.div>

        {/* Hogwarts Express chugging across the top */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <HogwartsExpress />
        </motion.div>

        <div className="relative">
          {/* Timeline line - subtle */}
          <div
            className="absolute left-8 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(180deg, #b8956f, rgba(184, 149, 111, 0.2), transparent)",
              opacity: 0.3,
            }}
          />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <motion.div
                  className="absolute left-2 top-1 w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  style={{
                    border: "2px solid #b8956f",
                    background: "rgba(10, 10, 15, 0.9)",
                    boxShadow: "0 0 20px rgba(184, 149, 111, 0.15), inset 0 0 10px rgba(184, 149, 111, 0.05)",
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  ✦
                </motion.div>

                <motion.div
                  className="glass rounded-sm p-6 hover:scale-[1.01] transition-transform duration-300"
                  style={{
                    border: "1px solid rgba(184, 149, 111, 0.15)",
                    boxShadow: "0 0 20px rgba(0,0,0,0.8), inset 0 0 10px rgba(184, 149, 111, 0.03)",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <p className="font-semibold text-[#b8956f]">{exp.company}</p>
                    </div>
                    <span
                      className="text-xs font-mono text-[#8b7d6b] bg-white/5 px-3 py-1 rounded-sm border border-white/10"
                    >
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[#a8a89a] text-sm leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-xs px-2.5 py-1 rounded-sm font-mono border"
                        style={{
                          background: "rgba(184, 149, 111, 0.08)",
                          color: "#b8956f",
                          border: "1px solid rgba(184, 149, 111, 0.2)",
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
