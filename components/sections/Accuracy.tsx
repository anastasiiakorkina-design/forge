"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";
import { ShieldCheck, Target, RefreshCw, X, Check } from "lucide-react";

const comparisons = [
  {
    type: "bad",
    label: "HALLUCINATION",
    text: "I see you recently raised a Series B — congrats!",
    note: "company raised no such round",
  },
  {
    type: "bad",
    label: "OFF-TOPIC",
    text: "By the way, have you considered switching to AWS?",
    note: "not relevant, not approved",
  },
  {
    type: "bad",
    label: "FALSE URGENCY",
    text: "This offer expires tonight at midnight!",
    note: "never approved, never sent",
  },
  {
    type: "good",
    label: "ACCURATE",
    text: "Saw your engineering blog post on distributed caching last week — that aligns with exactly the latency problem we solve.",
    note: "verified, on-brand, specific",
  },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Fact Verification",
    body: "Every claim checked against your knowledge base",
  },
  {
    icon: Target,
    title: "Scope Locking",
    body: "FORGE stays in its lane. Always.",
  },
  {
    icon: RefreshCw,
    title: "Smart Escalation",
    body: "Ambiguous? Routes to a human before sending.",
  },
];

export default function Accuracy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="accuracy" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">Enterprise-Grade Guardrails</SectionLabel>

        <h2
          className="text-[clamp(32px,5vw,64px)] leading-[1.1] mb-16 text-center text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Zero hallucinated claims. <em>Ever.</em>
        </h2>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {comparisons.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                ease: "easeOut",
              }}
              style={{ willChange: "transform" }}
            >
              <Card
                hover
                className="p-6 h-full flex flex-col gap-4"
                style={{
                  borderColor:
                    c.type === "good"
                      ? "rgba(34,197,94,0.25)"
                      : "rgba(255,68,68,0.15)",
                }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="text-[10px] font-semibold tracking-[0.15em]"
                    style={{
                      color: c.type === "good" ? "var(--success)" : "var(--danger)",
                    }}
                  >
                    {c.type === "bad" ? "❌" : "✅"} {c.label}
                  </span>
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        c.type === "good"
                          ? "rgba(34,197,94,0.1)"
                          : "rgba(255,68,68,0.1)",
                    }}
                  >
                    {c.type === "good" ? (
                      <Check size={12} color="var(--success)" />
                    ) : (
                      <X size={12} color="var(--danger)" />
                    )}
                  </div>
                </div>

                <p
                  className="text-[14px] leading-relaxed flex-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  &quot;{c.text}&quot;
                </p>

                <p className="text-[11px]" style={{ color: "var(--text-tertiary)" }}>
                  [{c.note}]
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-3 gap-5">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                className="flex gap-4 p-6 rounded-xl border border-[var(--border)]"
                style={{ background: "var(--surface)" }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--accent-dim)" }}
                >
                  <Icon size={18} color="var(--accent)" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[var(--text-primary)] mb-1">
                    {p.title}
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">{p.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
