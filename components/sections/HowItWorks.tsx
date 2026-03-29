"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";
import { Crosshair, ScanSearch, Sparkles, Zap } from "lucide-react";

const steps = [
  {
    number: "01",
    label: "DEFINE",
    icon: Crosshair,
    body: "Describe your ICP in plain English. Industry, company size, tech stack, signals. No Boolean logic required.",
  },
  {
    number: "02",
    label: "RESEARCH",
    icon: ScanSearch,
    body: "FORGE scrapes LinkedIn, company news, funding rounds, job postings, and product reviews to build a 360° prospect profile.",
  },
  {
    number: "03",
    label: "WRITE",
    icon: Sparkles,
    body: "Each email references something specific and real — a recent hire, a funding announcement, a pain that fits their exact stack.",
  },
  {
    number: "04",
    label: "EXECUTE",
    icon: Zap,
    body: "Sequences run automatically. Replies detected. Hot leads flagged. Meetings booked directly into your calendar.",
  },
];

const emailTabs = [
  {
    label: "Email Generated",
    to: "Marcus Chen, VP of Engineering @ Acme Corp",
    subject: "Your DACH expansion + the latency problem you're probably hitting",
    body: [
      { text: "Hi Marcus,", highlight: false },
      { text: "", highlight: false },
      {
        text: "I saw your team just expanded into DACH last quarter —",
        highlight: true,
      },
      {
        text: "congrats. That's a serious operational lift.",
        highlight: false,
      },
      { text: "", highlight: false },
      {
        text: "When teams push into new regions, the first thing that breaks is latency across distributed services. It's not a bad architecture problem — it's a data residency problem.",
        highlight: false,
      },
      { text: "", highlight: false },
      {
        text: "FORGE helps infra teams at your stage move faster without rewriting the stack. Happy to show you how Meridian Cloud handled the same transition in 3 weeks.",
        highlight: false,
      },
      { text: "", highlight: false },
      { text: "15 minutes this week?", highlight: false },
      { text: "— Alex", highlight: false },
    ],
    badge: "Personalised in 0.8s",
  },
  {
    label: "LinkedIn Message",
    to: "Priya Rajan, Head of Sales @ Orbital Systems",
    subject: "Saw your Series B announcement",
    body: [
      { text: "Hi Priya,", highlight: false },
      { text: "", highlight: false },
      {
        text: "Saw Orbital just closed a $40M Series B — that's a big milestone.",
        highlight: true,
      },
      { text: "", highlight: false },
      {
        text: "At that stage, most sales leaders tell me the bottleneck shifts from 'closing deals' to 'filling enough pipeline to support 3× headcount growth'.",
        highlight: false,
      },
      { text: "", highlight: false },
      {
        text: "We work with Series B teams specifically on that transition — usually adding 40–60 qualified meetings in the first 30 days.",
        highlight: false,
      },
      { text: "", highlight: false },
      { text: "Worth a quick chat?", highlight: false },
    ],
    badge: "Personalised in 1.1s",
  },
  {
    label: "Follow-up #3",
    to: "David Park, CEO @ Nexus AI",
    subject: "Re: One more thought",
    body: [
      { text: "David,", highlight: false },
      { text: "", highlight: false },
      {
        text: "Quick follow-up. I noticed Nexus just posted 3 open SDR roles last week —",
        highlight: true,
      },
      {
        text: "that tells me you're scaling outbound fast.",
        highlight: false,
      },
      { text: "", highlight: false },
      {
        text: "The timing might actually be perfect. Most of our customers layer FORGE in before hiring — it gives you the data to know exactly what SDR profile you need.",
        highlight: false,
      },
      { text: "", highlight: false },
      { text: "20 minutes?", highlight: false },
    ],
    badge: "Follow-up #3 of 6",
  },
];

function EmailDemo() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const handleTab = (i: number) => {
    setDirection(i > active ? 1 : -1);
    setActive(i);
  };

  const tab = emailTabs[active];

  return (
    <Card className="overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-[var(--border)]">
        {emailTabs.map((t, i) => (
          <button
            key={t.label}
            onClick={() => handleTab(i)}
            className={`px-5 py-3.5 text-[12px] font-medium transition-colors border-b-2 -mb-px ${
              i === active
                ? "text-[var(--accent)] border-[var(--accent)]"
                : "text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]"
            }`}
            style={{ fontFamily: "var(--font-geist, system-ui)" }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Email content */}
      <div className="p-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="flex flex-col gap-1 mb-5 pb-4 border-b border-[var(--border)]">
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] text-[var(--text-tertiary)] w-12 flex-shrink-0">To:</span>
                <span className="text-[13px] text-[var(--text-primary)]">{tab.to}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] text-[var(--text-tertiary)] w-12 flex-shrink-0">Re:</span>
                <span className="text-[13px] text-[var(--text-primary)] font-medium">{tab.subject}</span>
              </div>
            </div>

            {/* Body */}
            <div className="text-[14px] text-[var(--text-secondary)] leading-relaxed space-y-1 mb-5">
              {tab.body.map((line, i) => (
                <p key={i}>
                  {line.text === "" ? (
                    <br />
                  ) : line.highlight ? (
                    <span
                      className="rounded px-1 py-0.5"
                      style={{
                        background: "var(--accent-dim)",
                        color: "var(--text-primary)",
                        borderRadius: "4px",
                      }}
                    >
                      {line.text}
                    </span>
                  ) : (
                    line.text
                  )}
                </p>
              ))}
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] text-[11px] text-[var(--text-tertiary)]">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              {tab.badge}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Card>
  );
}

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">How It Works</SectionLabel>

        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-16 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Four steps. <em>Zero SDR hours wasted.</em>
        </h2>

        {/* Steps */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.12,
                  duration: 0.55,
                  ease: "easeOut",
                }}
                style={{ willChange: "transform" }}
              >
                <Card hover className="p-6 h-full flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <span
                      className="text-[11px] font-semibold tracking-[0.15em]"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {step.number}
                    </span>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: "var(--accent-dim)" }}
                    >
                      <Icon size={15} color="var(--accent)" />
                    </div>
                  </div>
                  <div>
                    <p
                      className="text-[11px] font-semibold tracking-[0.15em] mb-2"
                      style={{ color: "var(--accent)" }}
                    >
                      {step.label}
                    </p>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Email demo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.55 }}
        >
          <EmailDemo />
        </motion.div>
      </div>
    </section>
  );
}
