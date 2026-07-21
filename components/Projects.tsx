"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import PerchedSnitch from "./PerchedSnitch";

const projects = [
  {
    title: "D365 AI Agents Platform",
    description: "Multi-agent GenAI platform for Infosys automating Microsoft Dynamics 365 (X++) workflows. Four autonomous agents (Design Recovery, Code Review, Code Generation, Design Automation) share a RAG knowledge base with 8 human-in-the-loop approval gates and SSE-based live streaming.",
    tags: ["Azure OpenAI", "Multi-Agent", "RAG", "FastAPI", "PostgreSQL"],
    artifact: "🤖",
  },
  {
    title: "AI100 Device Backend Platform",
    description: "Backend development and stabilization of AI-powered healthcare devices in production. Integrated features into a mature codebase, added structured error handling, and resolved critical device UI, Debian package, cloud upload, and Mandara integration issues.",
    tags: ["Python", "GCP", "Domain-Driven Design", "Debian"],
    artifact: "🩺",
  },
  {
    title: "Apache NiFi Uploader for GCS",
    description: "End-to-end Apache NiFi (2.0.0-M3) data flow using GetFile, UpdateAttribute, and PutGCSObject processors. Recursively monitors nested directories and reliably uploads image data to Google Cloud Storage while preserving folder hierarchy.",
    tags: ["Apache NiFi", "Google Cloud Storage", "GCP Service Accounts"],
    artifact: "📊",
  },
  {
    title: "Auto Restart Framework for Devices",
    description: "End-to-end auto-restart orchestration with configurable daily schedules, persistent scheduling, user notifications, countdowns, and one-time postponement. Prevents restarts during calibration and tray activity for operational safety.",
    tags: ["Python", "NATS", "Scheduling", "Design Thinking"],
    artifact: "🔄",
  },
  {
    title: "First Boot Setup Automation",
    description: "First-boot setup system that securely configures devices before any application logic runs. Independent setup executable with separated logic and UI layers, secure identity + cloud credential configuration, and controlled reboot flow.",
    tags: ["Python", "Tkinter", "Linux"],
    artifact: "⚙️",
  },
  {
    title: "SigVet Device Platform",
    description: "Contributed to SigVet healthcare device platform from early development to production. Designed NiFi data flow for cloud uploads, built the report-generation module from scratch, and implemented a NATS pub-sub system following Domain-Driven Design.",
    tags: ["Python", "NATS", "Apache NiFi", "GCP", "DDD"],
    artifact: "🧪",
  },
  {
    title: "System & User Error Handling Framework",
    description: "Standardized error handling across Report Generator, Device Store, Order Store, and HL7 Bridge services. Added user-error classification for report generation and clear distinction between user vs system failures for faster debugging.",
    tags: ["Python", "pytest", "Critical Thinking"],
    artifact: "🛡️",
  },
  {
    title: "Production Stability & Release Engineering",
    description: "Production and post-release engineering for healthcare devices. Learned and implemented Debian packaging for device software, built and released packages via Jenkins, and resolved production tickets impacting upgrades, reboots, and installations.",
    tags: ["Jenkins", "Debian Packaging", "GCP", "Problem Solving"],
    artifact: "🚀",
  },
  {
    title: "Remote Desktop Reliability Enhancements",
    description: "Improved remote desktop session behavior for stable, long-running support sessions across device reboots. Enabled session persistence, introduced explicit termination controls, and eliminated unintended auto-disconnects.",
    tags: ["xrdp", "x11vnc", "systemd", "Linux"],
    artifact: "🖥️",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative glass rounded-sm p-6 cursor-pointer overflow-hidden group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transition: "box-shadow 0.3s, transform 0.3s",
        boxShadow: hovered
          ? "0 0 50px rgba(184, 149, 111, 0.2), inset 0 0 30px rgba(184, 149, 111, 0.05)"
          : "0 0 20px rgba(0,0,0,0.8), inset 0 0 10px rgba(184, 149, 111, 0.03)",
        border: "1px solid rgba(184, 149, 111, 0.15)",
        transform: hovered ? "translateY(-4px)" : "none",
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, #b8956f, transparent)`,
          opacity: hovered ? 0.4 : 0.1,
        }}
      />

      <div className="text-5xl mb-4">{project.artifact}</div>
      <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
      <p className="text-[#a8a89a] text-sm leading-relaxed mb-5">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-sm font-mono border"
            style={{
              background: "rgba(184, 149, 111, 0.08)",
              color: "#b8956f",
              border: "1px solid rgba(184, 149, 111, 0.2)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-40 px-6 max-w-6xl mx-auto relative">
      <motion.div
        className="mb-20 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="order-2 md:order-1">
          <div className="h-px w-16 bg-gradient-to-r from-[#b8956f] to-transparent mb-6 opacity-50" />
          <p className="text-xs uppercase tracking-[0.3em] text-[#8b7d6b] font-mono mb-4 font-semibold">
            Chapter Three: Achievements
          </p>
          <h2 className="title-cinematic">
            Legendary <span className="gradient-text">Artifacts</span>
          </h2>
        </div>
        <motion.div
          className="order-1 md:order-2 justify-self-center scale-75 md:scale-100 origin-center"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <PerchedSnitch />
        </motion.div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
