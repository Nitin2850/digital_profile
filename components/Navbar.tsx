"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-6"
    >
      <div
        className="flex items-center justify-between w-full max-w-5xl rounded-sm px-6 py-4 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(15, 15, 26, 0.7)"
            : "rgba(15, 15, 26, 0.3)",
          backdropFilter: "blur(20px)",
          border: scrolled ? "1px solid rgba(184, 149, 111, 0.15)" : "1px solid rgba(184, 149, 111, 0.05)",
          boxShadow: scrolled
            ? "0 0 30px rgba(0,0,0,0.8), inset 0 0 20px rgba(184, 149, 111, 0.02)"
            : "none",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          className="text-lg font-bold tracking-tight font-serif flex items-center gap-2 gradient-text"
        >
          🧙 <span>Nitin</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setActive(link.label);
                if (link.href === "#contact") {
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
                } else if (link.href === "#experience") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-train", { detail: { targetId: "experience" } })
                  );
                } else if (link.href === "#about") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-hat", { detail: { targetId: "about" } })
                  );
                } else if (link.href === "#skills") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-spellbook", { detail: { targetId: "skills" } })
                  );
                } else if (link.href === "#projects") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-snitch", { detail: { targetId: "projects" } })
                  );
                }
              }}
              className="px-4 py-2 rounded-sm text-sm transition-all duration-200 relative whitespace-nowrap"
              style={{
                color: active === link.label ? "#b8956f" : "#8b7d6b",
              }}
            >
              {active === link.label && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-sm"
                  style={{
                    background: "rgba(184, 149, 111, 0.08)",
                    border: "1px solid rgba(184, 149, 111, 0.15)",
                  }}
                />
              )}
              <span className="relative">{link.label}</span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="/lor.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm px-4 py-2 rounded-sm font-semibold transition-all duration-200"
            style={{
              background: "rgba(184, 149, 111, 0.05)",
              color: "#b8956f",
              border: "1px solid rgba(184, 149, 111, 0.2)",
            }}
          >
            LOR
          </a>
          <a
            href="/resume.pdf"
            className="text-sm px-4 py-2 rounded-sm font-semibold transition-all duration-200"
            style={{
              background: "rgba(184, 149, 111, 0.15)",
              color: "#b8956f",
              border: "1px solid rgba(184, 149, 111, 0.2)",
            }}
          >
            Resume
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-6 h-0.5 transition-all ${
              menuOpen ? "rotate-45 translate-y-2 bg-[#b8956f]" : "bg-gray-500"
            }`}
          />
          <span
            className={`block w-6 h-0.5 transition-all ${
              menuOpen ? "opacity-0" : "bg-gray-500"
            }`}
          />
          <span
            className={`block w-6 h-0.5 transition-all ${
              menuOpen ? "-rotate-45 -translate-y-2 bg-[#b8956f]" : "bg-gray-500"
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-6 right-6 glass rounded-sm p-4 md:hidden"
          style={{
            border: "1px solid rgba(184, 149, 111, 0.15)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setActive(link.label);
                setMenuOpen(false);
                if (link.href === "#contact") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-owl", {
                      detail: {
                        fromX: window.innerWidth - 60,
                        fromY: 80,
                        targetId: "contact",
                      },
                    })
                  );
                } else if (link.href === "#experience") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-train", { detail: { targetId: "experience" } })
                  );
                } else if (link.href === "#about") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-hat", { detail: { targetId: "about" } })
                  );
                } else if (link.href === "#skills") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-spellbook", { detail: { targetId: "skills" } })
                  );
                } else if (link.href === "#projects") {
                  e.preventDefault();
                  window.dispatchEvent(
                    new CustomEvent("summon-snitch", { detail: { targetId: "projects" } })
                  );
                }
              }}
              className="block py-3 px-4 rounded-sm text-sm text-[#a8a89a] hover:text-[#b8956f] hover:bg-white/5 transition-all"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-2 mt-3 pt-3 border-t border-[#b8956f]/10">
            <a
              href="/lor.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center text-sm px-4 py-2 rounded-sm font-semibold transition-all duration-200"
              style={{
                background: "rgba(184, 149, 111, 0.05)",
                color: "#b8956f",
                border: "1px solid rgba(184, 149, 111, 0.2)",
              }}
            >
              LOR
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center text-sm px-4 py-2 rounded-sm font-semibold transition-all duration-200"
              style={{
                background: "rgba(184, 149, 111, 0.15)",
                color: "#b8956f",
                border: "1px solid rgba(184, 149, 111, 0.2)",
              }}
            >
              Resume
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
