"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

function useCountUp(target: number, duration = 600) {
  const [display, setDisplay] = useState(target);
  const frameRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const startValRef = useRef<number>(target);

  const start = useCallback(
    (from: number, to: number) => {
      cancelAnimationFrame(frameRef.current);
      startRef.current = performance.now();
      startValRef.current = from;

      const animate = (now: number) => {
        const progress = Math.min((now - startRef.current) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(startValRef.current + (to - startValRef.current) * eased));
        if (progress < 1) frameRef.current = requestAnimationFrame(animate);
      };

      frameRef.current = requestAnimationFrame(animate);
    },
    [duration]
  );

  useEffect(() => {
    start(display, target);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target]); // eslint-disable-line

  return display;
}

function formatCurrency(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1000)}K`;
  return `$${n}`;
}

export default function RoiCalculator() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [headcount, setHeadcount] = useState(5);
  const [dealSize, setDealSize] = useState(50000);
  const [replyRate, setReplyRate] = useState(2);

  // Calculations (intentionally generous to be aspirational)
  const baselineEmails = headcount * 200; // emails/month per SDR
  const forgePipeline = Math.round(
    baselineEmails * ((8.7 - replyRate) / 100) * 0.4 * dealSize
  );
  const meetingsAdded = Math.round(baselineEmails * ((8.7 - replyRate) / 100) * 0.4);
  const hoursSaved = Math.round(headcount * 56); // 56 hrs saved per SDR/month

  const displayPipeline = useCountUp(Math.max(forgePipeline, 0));
  const displayMeetings = useCountUp(Math.max(meetingsAdded, 0));
  const displayHours = useCountUp(hoursSaved);

  return (
    <section id="roi" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto">
        <SectionLabel className="mb-8">ROI You Can Prove</SectionLabel>

        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-4 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Put in your numbers. <em>See your pipeline.</em>
        </h2>
        <p className="text-[15px] text-[var(--text-secondary)] mb-12">
          Adjust the sliders to model your team&apos;s potential with FORGE.
        </p>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="rounded-2xl border border-[var(--border)] overflow-hidden"
          style={{ background: "var(--surface-2)" }}
        >
          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
            {/* Inputs */}
            <div className="p-8 flex flex-col gap-10">
              <h3
                className="text-[17px] font-semibold text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-geist, system-ui)" }}
              >
                Your team
              </h3>

              {/* Slider 1 */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-[13px] text-[var(--text-secondary)]">
                    SDR headcount
                  </label>
                  <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                    {headcount}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={50}
                  value={headcount}
                  onChange={(e) => setHeadcount(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--accent) ${((headcount - 1) / 49) * 100}%, var(--surface-2) ${((headcount - 1) / 49) * 100}%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[11px] text-[var(--text-tertiary)]">1</span>
                  <span className="text-[11px] text-[var(--text-tertiary)]">50</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-[13px] text-[var(--text-secondary)]">
                    Average deal size
                  </label>
                  <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                    {formatCurrency(dealSize)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={500000}
                  step={5000}
                  value={dealSize}
                  onChange={(e) => setDealSize(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--accent) ${((dealSize - 5000) / 495000) * 100}%, var(--surface-2) ${((dealSize - 5000) / 495000) * 100}%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[11px] text-[var(--text-tertiary)]">$5K</span>
                  <span className="text-[11px] text-[var(--text-tertiary)]">$500K</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-[13px] text-[var(--text-secondary)]">
                    Current reply rate
                  </label>
                  <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                    {replyRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.1}
                  value={replyRate}
                  onChange={(e) => setReplyRate(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, var(--accent) ${((replyRate - 0.5) / 9.5) * 100}%, var(--surface-2) ${((replyRate - 0.5) / 9.5) * 100}%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[11px] text-[var(--text-tertiary)]">0.5%</span>
                  <span className="text-[11px] text-[var(--text-tertiary)]">10%</span>
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="p-8 flex flex-col gap-6">
              <h3
                className="text-[17px] font-semibold text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-geist, system-ui)" }}
              >
                With FORGE, your team could generate:
              </h3>

              <div className="flex flex-col gap-6 flex-1">
                {/* Pipeline */}
                <div>
                  <p
                    className="text-[clamp(40px,5vw,64px)] leading-none italic font-normal mb-1"
                    style={{
                      fontFamily: "var(--font-instrument-serif, Georgia, serif)",
                      color: "var(--accent)",
                    }}
                  >
                    {formatCurrency(displayPipeline)}
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    additional pipeline per month
                  </p>
                </div>

                <div className="h-px bg-[var(--border)]" />

                {/* Meetings */}
                <div className="flex items-baseline gap-3">
                  <span
                    className="text-[32px] font-semibold text-[var(--text-primary)]"
                    style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
                  >
                    {displayMeetings}
                  </span>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    estimated meetings added / month
                  </p>
                </div>

                {/* Hours */}
                <div className="flex items-baseline gap-3">
                  <span
                    className="text-[32px] font-semibold text-[var(--text-primary)]"
                    style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
                  >
                    {displayHours}
                  </span>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    SDR hours saved / month
                  </p>
                </div>
              </div>

              <Button variant="primary" href="#final-cta" className="w-full justify-center">
                See the full breakdown →
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
