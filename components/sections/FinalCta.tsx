"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { Lock, ShieldCheck, Server, Activity } from "lucide-react";

const trust = [
  { Icon: Lock, label: "SOC 2 Type II" },
  { Icon: ShieldCheck, label: "GDPR Compliant" },
  { Icon: Server, label: "End-to-end encrypted" },
  { Icon: Activity, label: "99.9% uptime SLA" },
];

export default function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="final-cta"
      className="py-[160px] px-6 border-t border-[var(--border)] relative overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div ref={ref} className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <SectionLabel className="justify-center">Ready when you are</SectionLabel>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="text-[clamp(36px,5.5vw,72px)] leading-[1.05] mb-6"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          <span className="text-[var(--text-primary)]">Ready to let FORGE</span>
          <br />
          <em style={{ color: "var(--accent)" }}>fill your calendar?</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-[16px] text-[var(--text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Book a 30-minute demo. We&apos;ll build your first sequence live using
          your actual ICP. No slides. No generic pitch.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <Button variant="primary" size="lg" href="#">
            Book a Demo →
          </Button>
          <Button variant="ghost" size="lg" href="#">
            Start Free Trial
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="text-[12px] text-[var(--text-tertiary)] mb-12"
        >
          No credit card. Setup in 5 minutes. Cancel anytime.
        </motion.p>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {trust.map(({ Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-[12px]"
              style={{ color: "var(--text-tertiary)" }}
            >
              <Icon size={13} />
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
