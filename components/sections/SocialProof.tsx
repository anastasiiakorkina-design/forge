"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";

const results = [
  {
    company: "Meridian Cloud",
    quote:
      "Reply rate went from 2.1% to 9.4% in the first month. We cut our SDR team from 8 to 3 and 3×'d pipeline.",
    metricLabel: "Reply Rate",
    before: "2.1%",
    after: "9.4%",
    role: "Head of Growth",
    name: "Tyler Brooks",
  },
  {
    company: "Axiom Data",
    quote:
      "FORGE booked 47 meetings in week one. Our best SDR books 12 a month. The math stopped making sense.",
    metricLabel: "Meetings Booked",
    before: "12/mo",
    after: "47/wk",
    role: "VP Sales",
    name: "Anjali Mehta",
  },
];

const marqueeCompanies = [
  "Meridian",
  "Axiom",
  "Nexus AI",
  "Orbital",
  "Strata",
  "Vanta",
  "Corcel",
  "Fathom",
  "Runway",
  "Assembled",
  "Replit",
  "Superhuman",
];

export default function SocialProof() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="results" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">Results</SectionLabel>

        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-16 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Numbers your VP Sales <em>will frame.</em>
        </h2>

        {/* Result cards */}
        <div ref={ref} className="grid md:grid-cols-2 gap-5 mb-20">
          {results.map((r, i) => (
            <motion.div
              key={r.company}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.15,
                duration: 0.55,
                ease: "easeOut",
              }}
              style={{ willChange: "transform" }}
            >
              <Card hover className="p-8 h-full flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-semibold tracking-[0.15em]"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {r.company.toUpperCase()}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} style={{ color: "var(--accent)", fontSize: 12 }}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-[16px] text-[var(--text-primary)] leading-relaxed flex-1">
                  &quot;{r.quote}&quot;
                </p>

                <div>
                  <p className="text-[11px] text-[var(--text-tertiary)] mb-3 uppercase tracking-[0.1em]">
                    {r.metricLabel}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-[28px] text-[var(--text-tertiary)] font-medium">
                      {r.before}
                    </span>
                    <svg width="32" height="12" viewBox="0 0 32 12">
                      <path
                        d="M0 6h26M22 2l6 4-6 4"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      className="text-[28px] font-semibold"
                      style={{
                        fontFamily: "var(--font-instrument-serif, Georgia, serif)",
                        color: "var(--accent)",
                      }}
                    >
                      {r.after}
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] mt-3">
                    — {r.name}, {r.role} @ {r.company}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <div className="overflow-hidden mb-20 py-4 border-y border-[var(--border)]">
          <div className="marquee-track">
            {[...marqueeCompanies, ...marqueeCompanies].map((c, i) => (
              <span
                key={i}
                className="mx-8 text-[13px] uppercase tracking-[0.2em]"
                style={{ color: "var(--text-tertiary)" }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Pull quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.55 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p
            className="text-[clamp(20px,3vw,32px)] leading-relaxed mb-6 text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
          >
            &quot;I was skeptical. Now I&apos;m the person at every conference
            telling everyone to <em style={{ color: "var(--accent)" }}>just try it.</em>&quot;
          </p>
          <p className="text-[14px] text-[var(--text-secondary)]">
            — Sarah K., VP Sales @ Orbital Systems
          </p>
        </motion.div>
      </div>
    </section>
  );
}
