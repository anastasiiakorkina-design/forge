"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";
import { X } from "lucide-react";

const problems = [
  {
    title: "Manual research kills momentum",
    body: "Your rep spends 2 hours researching before writing one email. By then, the prospect went with a competitor.",
  },
  {
    title: "Generic sequences get ignored",
    body: "Templates that start with 'Hi {FirstName}, I hope this finds you well' have a 1.2% reply rate. We've measured it.",
  },
  {
    title: "Follow-up is inconsistent",
    body: "Reps follow up 1.3 times on average. Deals close after 5–8 touches. The gap is where your pipeline goes to die.",
  },
];

export default function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="problem" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">The Problem With Outbound Today</SectionLabel>

        <h2
          className="text-[clamp(36px,5vw,64px)] leading-[1.1] mb-16 max-w-2xl"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          <span className="text-[var(--text-primary)]">SDRs spend 73% of their time</span>
          <br />
          <span className="italic text-[var(--accent)]">not selling.</span>
        </h2>

        <div ref={ref} className="grid md:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.15,
                duration: 0.55,
                ease: "easeOut",
              }}
              style={{ willChange: "transform" }}
            >
              <Card
                hover
                className="p-7 h-full flex flex-col gap-5"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(255,68,68,0.1)" }}
                >
                  <X size={18} color="var(--danger)" strokeWidth={2.5} />
                </div>
                <div>
                  <h3
                    className="text-[17px] font-semibold text-[var(--text-primary)] mb-3"
                    style={{ fontFamily: "var(--font-geist, system-ui)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
