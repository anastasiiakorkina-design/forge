"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

const navLinks = [
  { label: "Product", href: "#capabilities" },
  { label: "Use Cases", href: "#how-it-works" },
  { label: "Benchmarks", href: "#benchmarks" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileLink = () => setMobileOpen(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(10,10,11,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M4 4h20v8H12v4h12v8H4v-8h12v-4H4V4z"
                  fill="var(--accent)"
                />
              </svg>
            </div>
            <span
              className="font-semibold text-[15px] tracking-[0.1em] text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-geist, system-ui)" }}
            >
              FORGE
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              Sign In
            </a>
            <Button variant="primary" size="sm" href="#final-cta">
              Start Free
            </Button>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="w-5 h-px bg-[var(--text-primary)]" />
            <span className="w-5 h-px bg-[var(--text-primary)]" />
            <span className="w-3 h-px bg-[var(--text-primary)]" />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-[var(--bg)] flex flex-col px-6 py-8"
          >
            <div className="flex items-center justify-between mb-12">
              <a href="#" className="flex items-center gap-3" onClick={handleMobileLink}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M4 4h20v8H12v4h12v8H4v-8h12v-4H4V4z" fill="var(--accent)" />
                </svg>
                <span className="font-semibold text-[15px] tracking-[0.1em] text-[var(--text-primary)]">
                  FORGE
                </span>
              </a>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={handleMobileLink}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.25 }}
                  className="text-[32px] font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors py-2"
                  style={{ fontFamily: "var(--font-geist, system-ui)" }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-8 border-t border-[var(--border)]">
              <Button variant="primary" href="#final-cta" className="w-full justify-center" onClick={handleMobileLink}>
                Start Free
              </Button>
              <Button variant="ghost" href="#" className="w-full justify-center" onClick={handleMobileLink}>
                Sign In
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
