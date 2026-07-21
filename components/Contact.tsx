"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import PerchedOwl from "./PerchedOwl";

const socials = [
  { label: "GitHub", icon: "⚡", href: "https://github.com/", },
  { label: "LinkedIn", icon: "🔗", href: "https://www.linkedin.com/in/nitin-b545551b1", },
  { label: "Email", icon: "📧", href: "mailto:ni28sn50@gmail.com", },
  { label: "Phone", icon: "📱", href: "tel:+919219786405", },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const to = "ni28sn50@gmail.com";
    const subject = `Portfolio message from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  const sent = status === "sent";

  return (
    <section id="contact" ref={ref} className="py-40 px-6 max-w-4xl mx-auto relative">
      <motion.div
        className="mb-20 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="order-2 md:order-1">
          <div className="h-px w-16 bg-gradient-to-r from-[#b8956f] to-transparent mb-6 opacity-50" />
          <p className="text-xs uppercase tracking-[0.3em] text-[#8b7d6b] font-mono mb-4 font-semibold">
            Final Chapter: Connection
          </p>
          <h2 className="title-cinematic mb-6">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-[#a8a89a] max-w-lg">
            Have a project, a question, or a mystery to solve? Reach out. I respond to all messages sent via the magical channels below.
          </p>
        </div>
        <motion.div
          className="order-1 md:order-2 justify-self-center scale-75 md:scale-100 origin-center"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <PerchedOwl />
        </motion.div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Message form */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {sent ? (
            <motion.div
              className="glass-gold rounded-sm p-10 text-center h-full flex flex-col items-center justify-center"
              animate={{ scale: [0.95, 1.05, 1] }}
              transition={{ duration: 0.6 }}
              style={{
                border: "1px solid rgba(184, 149, 111, 0.2)",
                boxShadow: "0 0 40px rgba(184, 149, 111, 0.15)",
              }}
            >
              <div className="text-6xl mb-4">✨</div>
              <h3 className="text-xl font-bold gradient-text mb-2">Owl Dispatched</h3>
              <p className="text-[#8b7d6b]">Your email client should have opened. Hit send there to complete delivery.</p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass rounded-sm p-8 space-y-5"
              style={{
                border: "1px solid rgba(184, 149, 111, 0.15)",
                boxShadow: "0 0 20px rgba(0,0,0,0.8)",
              }}
            >
              {[
                { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((field) => (
                <div key={field.id}>
                  <label className="text-xs text-[#b8956f] uppercase tracking-widest block mb-2 font-semibold">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-[#b8956f] transition-colors text-sm"
                  />
                </div>
              ))}
              <div>
                <label className="text-xs text-[#b8956f] uppercase tracking-widest block mb-2 font-semibold">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-[#b8956f] transition-colors text-sm resize-none"
                />
              </div>
              <motion.button
                type="submit"
                className="w-full py-3 rounded-sm font-semibold text-black transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #b8956f, #8b7355)",
                  boxShadow: "0 0 30px rgba(184, 149, 111, 0.2)",
                }}
                whileHover={{
                  boxShadow: "0 0 60px rgba(184, 149, 111, 0.4)",
                }}
              >
                Send →
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          <div
            className="glass rounded-sm p-6 mb-2"
            style={{
              border: "1px solid rgba(184, 149, 111, 0.15)",
              boxShadow: "0 0 20px rgba(0,0,0,0.8)",
            }}
          >
            <h3 className="text-base font-bold text-white mb-1">Open to Opportunities</h3>
            <p className="text-[#a8a89a] text-sm leading-relaxed">
              Seeking roles in Generative AI, Backend Engineering, and Enterprise Cloud Systems. Let's build next-generation AI systems together.
            </p>
            <div className="text-xs font-mono text-[#b8956f] space-y-1 mt-3">
              <div>📍 Bengaluru, Karnataka</div>
              <div>📧 ni28sn50@gmail.com</div>
              <div>📱 +91-9219786405</div>
            </div>
          </div>

          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass rounded-sm px-6 py-4 flex items-center gap-4 hover:scale-105 transition-transform duration-200"
              style={{
                border: "1px solid rgba(184, 149, 111, 0.15)",
                boxShadow: "0 0 20px rgba(0,0,0,0.8)",
              }}
              whileHover={{
                boxShadow: "0 0 40px rgba(184, 149, 111, 0.2)",
              }}
            >
              <span className="text-2xl">{s.icon}</span>
              <span className="font-semibold text-[#b8956f]">{s.label}</span>
              <span className="ml-auto text-[#8b7d6b] text-sm">↗</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
