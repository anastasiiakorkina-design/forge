"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";

const terminalSteps = [
  { icon: "✓", text: "Found 2,847 qualified leads matching ICP", done: true },
  { icon: "✓", text: "Researched LinkedIn + company news for 847 prospects", done: true },
  { icon: "✓", text: "Generated 847 unique email variants", done: true },
  { icon: "⏳", text: "Sending sequence — 12 replies received", done: false },
  { icon: "📅", text: "3 meetings booked today", done: false },
];

const companies = ["Stripe", "Vercel", "Linear", "Notion", "Rippling"];

function TerminalLine({
  step,
  visible,
}: {
  step: (typeof terminalSteps)[0];
  visible: boolean;
}) {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!visible) return;
    setTyping(true);
    indexRef.current = 0;
    setText("");
    const interval = setInterval(() => {
      indexRef.current++;
      setText(step.text.slice(0, indexRef.current));
      if (indexRef.current >= step.text.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [visible, step.text]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-start gap-3 text-[13px]"
    >
      <span
        className="mt-[2px] w-4 flex-shrink-0"
        style={{ color: step.done ? "var(--success)" : "var(--accent)" }}
      >
        {step.icon}
      </span>
      <span style={{ color: "var(--text-secondary)" }}>
        {text}
        {typing && (
          <span
            className="inline-block w-[2px] h-[13px] ml-[1px] align-middle"
            style={{ background: "var(--accent)", animation: "blink 0.7s step-end infinite" }}
          />
        )}
      </span>
    </motion.div>
  );
}

function TerminalDemo() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const delays = [400, 2200, 4000, 5800, 7400];
    const timers = delays.map((delay, i) =>
      setTimeout(() => setVisibleCount(i + 1), delay)
    );
    // loop
    const loop = setTimeout(() => setVisibleCount(0), 11000);
    timers.push(loop);
    return () => timers.forEach(clearTimeout);
  }, [visibleCount === 0 ? 0 : -1]); // restart on reset

  // Restart loop
  useEffect(() => {
    if (visibleCount !== 0) return;
    const t = setTimeout(() => setVisibleCount(1), 500);
    return () => clearTimeout(t);
  }, [visibleCount]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="w-full max-w-2xl mx-auto mt-14 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] overflow-hidden"
      style={{ boxShadow: "0 0 60px rgba(232,255,71,0.06)" }}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] text-[var(--text-tertiary)] tracking-wide flex-1 text-center -ml-2">
          forge — outbound engine
        </span>
        <span className="flex items-center gap-1.5 text-[11px]">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "var(--success)",
              boxShadow: "0 0 6px var(--success)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
          <span style={{ color: "var(--success)" }}>LIVE</span>
        </span>
      </div>

      {/* Terminal body */}
      <div className="p-5 flex flex-col gap-3 min-h-[160px]">
        {terminalSteps.map((step, i) => (
          <TerminalLine key={i} step={step} visible={visibleCount > i} />
        ))}
      </div>
    </motion.div>
  );
}

const wordVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55 },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6"
      style={{ overflow: "hidden" }}
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <SectionLabel>The Autonomous Outbound Engine</SectionLabel>
        </motion.div>

        {/* H1 */}
        <h1 className="mb-6">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {["Your", "pipeline,"].map((word, i) => (
              <motion.span
                key={word}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-[clamp(42px,7vw,88px)] leading-[1.05] font-normal text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1">
            {["already", "booked."].map((word, i) => (
              <motion.span
                key={word}
                custom={i + 2}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-[clamp(42px,7vw,88px)] leading-[1.05] italic"
                style={{
                  fontFamily: "var(--font-instrument-serif, Georgia, serif)",
                  color: "var(--accent)",
                }}
              >
                {word}
              </motion.span>
            ))}
          </div>
        </h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="max-w-[560px] text-[16px] text-[var(--text-secondary)] leading-relaxed mb-10"
        >
          FORGE researches every prospect, writes genuinely personal emails,
          follows up at exactly the right moment, and books the meeting —
          without a human touching it.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <Button variant="primary" size="lg" href="#final-cta">
            Book a Live Demo →
          </Button>
          <Button variant="ghost" size="lg" href="#how-it-works">
            See it build a sequence →
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 text-[12px] text-[var(--text-tertiary)]"
        >
          <span className="mr-2">Trusted by sales teams at</span>
          {companies.map((c, i) => (
            <span key={c} className="flex items-center gap-2">
              {i > 0 && <span className="opacity-30">·</span>}
              <span className="hover:text-[var(--text-secondary)] transition-colors cursor-default">
                {c}
              </span>
            </span>
          ))}
        </motion.div>

        {/* Terminal */}
        <TerminalDemo />
      </div>

      <style jsx global>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}
