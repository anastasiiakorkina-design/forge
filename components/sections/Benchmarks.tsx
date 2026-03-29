"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

const tabs = ["Reply Rate", "Meeting Book Rate", "Time to Pipeline"];

const data = {
  "Reply Rate": [
    { name: "FORGE", value: 8.7, label: "8.7%", forge: true },
    { name: "Outreach.io", value: 4.2, label: "4.2%", forge: false },
    { name: "Apollo", value: 3.8, label: "3.8%", forge: false },
    { name: "Manual SDR", value: 2.9, label: "2.9%", forge: false },
    { name: "Industry avg", value: 1.8, label: "1.8%", forge: false },
  ],
  "Meeting Book Rate": [
    { name: "FORGE", value: 4.1, label: "4.1%", forge: true },
    { name: "Outreach.io", value: 1.9, label: "1.9%", forge: false },
    { name: "Apollo", value: 1.7, label: "1.7%", forge: false },
    { name: "Manual SDR", value: 1.4, label: "1.4%", forge: false },
    { name: "Industry avg", value: 0.9, label: "0.9%", forge: false },
  ],
  "Time to Pipeline": [
    { name: "FORGE", value: 95, label: "4d", forge: true },
    { name: "Outreach.io", value: 60, label: "12d", forge: false },
    { name: "Apollo", value: 55, label: "15d", forge: false },
    { name: "Manual SDR", value: 40, label: "21d", forge: false },
    { name: "Industry avg", value: 25, label: "31d", forge: false },
  ],
};

const stats = [
  { value: "3.4×", label: "average reply rate vs industry baseline" },
  { value: "61%", label: "reduction in SDR research time" },
  { value: "28d", label: "average time to first $10K closed deal" },
];

function BenchmarkBar({
  row,
  maxValue,
  inView,
  delay,
}: {
  row: (typeof data)["Reply Rate"][0];
  maxValue: number;
  inView: boolean;
  delay: number;
}) {
  const pct = (row.value / maxValue) * 100;

  return (
    <div className="flex items-center gap-4">
      <span className="text-[13px] text-[var(--text-secondary)] w-28 flex-shrink-0 text-right">
        {row.name}
      </span>
      <div className="flex-1 h-2 rounded-full bg-[var(--surface-2)] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{
            delay,
            duration: 0.9,
            ease: "easeOut",
          }}
          style={{
            background: row.forge ? "var(--accent)" : "var(--surface-2)",
            border: row.forge ? "none" : "1px solid var(--border)",
            willChange: "width",
          }}
        />
      </div>
      <span
        className="text-[13px] w-10 flex-shrink-0 font-medium"
        style={{ color: row.forge ? "var(--accent)" : "var(--text-secondary)" }}
      >
        {row.label}
      </span>
    </div>
  );
}

export default function Benchmarks() {
  const [activeTab, setActiveTab] = useState("Reply Rate");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const rows = data[activeTab as keyof typeof data];
  const maxValue = Math.max(...rows.map((r) => r.value));

  return (
    <section id="benchmarks" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto">
        <SectionLabel className="mb-8">Benchmarks</SectionLabel>

        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-4 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Tested. <em>Not estimated.</em>
        </h2>
        <p className="text-[15px] text-[var(--text-secondary)] mb-12 max-w-xl">
          We ran FORGE against manual SDR outreach and competing tools across
          180,000 sequences. Here&apos;s what the data shows.
        </p>

        {/* Tabs */}
        <div className="flex gap-1 mb-10 p-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-md text-[13px] font-medium transition-all duration-200"
              style={{
                background: activeTab === tab ? "var(--surface-2)" : "transparent",
                color: activeTab === tab ? "var(--text-primary)" : "var(--text-secondary)",
                border: activeTab === tab ? "1px solid var(--border)" : "1px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Chart */}
        <div ref={ref} className="flex flex-col gap-4 mb-16">
          {rows.map((row, i) => (
            <BenchmarkBar
              key={row.name}
              row={row}
              maxValue={maxValue}
              inView={inView}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Stat callouts */}
        <div className="grid sm:grid-cols-3 gap-px border border-[var(--border)] rounded-xl overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.45 }}
              className="p-8 flex flex-col gap-2"
              style={{ background: "var(--surface)" }}
            >
              <span
                className="text-[clamp(48px,6vw,80px)] leading-none italic"
                style={{
                  fontFamily: "var(--font-instrument-serif, Georgia, serif)",
                  color: "var(--accent)",
                }}
              >
                {stat.value}
              </span>
              <span className="text-[13px] text-[var(--text-secondary)]">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
