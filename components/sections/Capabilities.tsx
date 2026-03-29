"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";
import { Mail, Link2, Phone, MessageCircle, ArrowLeftRight, CalendarCheck } from "lucide-react";

const crmLogos = [
  { name: "Salesforce", color: "#00A1E0", abbr: "SF" },
  { name: "HubSpot", color: "#FF7A59", abbr: "HS" },
  { name: "Pipedrive", color: "#27AE60", abbr: "PD" },
];

const channels = [
  { Icon: Mail, label: "Email" },
  { Icon: Link2, label: "LinkedIn" },
  { Icon: Phone, label: "Phone" },
  { Icon: MessageCircle, label: "WhatsApp" },
];

const fakeEmails = [
  { from: "sarah@meridiancloud.com", subject: "Re: Your outreach — definitely interested", hot: true },
  { from: "james@axiomdata.io", subject: "Can we do Thursday 2pm?", hot: true },
  { from: "mok@strata.co", subject: "Forward to my VP Sales", hot: false },
];

function ProspectCardBuilding({ inView }: { inView: boolean }) {
  const [step, setStep] = useState(0);

  const fields = [
    { label: "Company", value: "Meridian Cloud" },
    { label: "Role", value: "VP of Engineering" },
    { label: "Funding", value: "Series B — $22M (3 months ago)" },
    { label: "Recent news", value: "Expanded into DACH market" },
    { label: "Tech stack", value: "AWS, Kubernetes, PostgreSQL" },
    { label: "Pain signal", value: "3 open SDR roles posted this week" },
  ];

  useEffect(() => {
    if (!inView) return;
    setStep(0);
    const timers = fields.map((_, i) =>
      setTimeout(() => setStep(i + 1), 500 + i * 700)
    );
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <div className="space-y-2">
      {fields.map((f, i) => (
        <motion.div
          key={f.label}
          initial={{ opacity: 0, x: -10 }}
          animate={step > i ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.3 }}
          className="flex items-start gap-3 text-[12px]"
        >
          <span className="text-[var(--text-tertiary)] w-20 flex-shrink-0 pt-0.5">{f.label}</span>
          <span className="text-[var(--text-primary)]">{f.value}</span>
        </motion.div>
      ))}
    </div>
  );
}

function CrmSync({ inView }: { inView: boolean }) {
  const [dotPos, setDotPos] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setDotPos((p) => (p + 1) % 100);
    }, 30);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div className="flex items-center justify-between gap-4">
      {crmLogos.map((crm, i) => (
        <div key={crm.name} className="flex flex-col items-center gap-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[11px] font-bold text-white"
            style={{ background: crm.color + "33", border: `1px solid ${crm.color}44`, color: crm.color }}
          >
            {crm.abbr}
          </div>
          <span className="text-[10px] text-[var(--text-tertiary)]">{crm.name}</span>
        </div>
      ))}
      <div className="flex items-center gap-1">
        <ArrowLeftRight size={16} color="var(--accent)" />
        <span className="text-[11px] text-[var(--accent)]">sync</span>
      </div>
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-[11px] font-bold"
        style={{ background: "var(--accent-dim)", border: "1px solid var(--accent)", color: "var(--accent)" }}
      >
        FG
      </div>
    </div>
  );
}

function InboxReplies() {
  return (
    <div className="space-y-2">
      {fakeEmails.map((email, i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="w-6 h-6 rounded-full bg-[var(--surface-2)] flex-shrink-0 flex items-center justify-center">
            <span className="text-[9px] text-[var(--text-tertiary)]">
              {email.from[0].toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-[var(--text-secondary)] truncate">{email.from}</p>
            <p className="text-[11px] text-[var(--text-primary)] truncate">{email.subject}</p>
          </div>
          {email.hot && (
            <span
              className="flex-shrink-0 px-1.5 py-0.5 rounded text-[9px] font-semibold"
              style={{ background: "var(--accent-dim)", color: "var(--accent)" }}
            >
              HOT
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const anim = (delay: number) => ({
    initial: { opacity: 0, y: 24 } as const,
    animate: (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }) as { opacity: number; y: number },
    transition: { delay, duration: 0.55 },
    style: { willChange: "transform" as const },
  });

  return (
    <section id="capabilities" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">Capabilities</SectionLabel>
        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-16 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Everything outbound. <em>One platform.</em>
        </h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Large card: AI Prospect Research (2/3 width) */}
          <motion.div {...anim(0)} className="md:col-span-2">
            <Card hover className="p-7 h-full flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-[var(--accent)] mb-2">
                  AI PROSPECT RESEARCH
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Builds a complete 360° prospect profile from 12+ data sources in seconds.
                </p>
              </div>
              <ProspectCardBuilding inView={inView} />
            </Card>
          </motion.div>

          {/* Small card: Multi-channel */}
          <motion.div {...anim(0.1)}>
            <Card hover className="p-7 h-full flex flex-col gap-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-[var(--accent)] mb-2">
                  MULTI-CHANNEL SEQUENCES
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  One workflow. Every channel your buyer uses.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {channels.map(({ Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 p-3 rounded-lg border border-[var(--border)]"
                    style={{ background: "var(--surface-2)" }}
                  >
                    <Icon size={14} color="var(--accent)" />
                    <span className="text-[12px] text-[var(--text-secondary)]">{label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Small card: Reply Detection */}
          <motion.div {...anim(0.15)}>
            <Card hover className="p-7 h-full flex flex-col gap-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-[var(--accent)] mb-2">
                  REPLY DETECTION
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Hot leads auto-flagged. Cold ones de-prioritised. No manual triage.
                </p>
              </div>
              <InboxReplies />
            </Card>
          </motion.div>

          {/* Large card: CRM Sync */}
          <motion.div {...anim(0.2)} className="md:col-span-2">
            <Card hover className="p-7 h-full flex flex-col gap-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-[var(--accent)] mb-2">
                  CRM SYNC
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Bidirectional sync with your CRM. Every touch, every reply, every meeting — logged automatically.
                </p>
              </div>
              <CrmSync inView={inView} />
            </Card>
          </motion.div>

          {/* Full-width card: Meeting Booking */}
          <motion.div {...anim(0.25)} className="md:col-span-3">
            <Card
              hover
              className="p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.15em] text-[var(--accent)] mb-2">
                  MEETING BOOKING
                </p>
                <p className="text-[var(--text-primary)] text-[22px] font-semibold mb-1">
                  3 meetings booked today
                </p>
                <p className="text-[14px] text-[var(--text-secondary)]">
                  Avg. <strong style={{ color: "var(--text-primary)" }}>4.2 days</strong> from first touch to booked call
                </p>
              </div>
              <div className="flex gap-3">
                {["Mon", "Wed", "Fri"].map((day, i) => (
                  <div
                    key={day}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg border"
                    style={{
                      borderColor: "var(--accent)",
                      background: "var(--accent-dim)",
                      minWidth: 72,
                    }}
                  >
                    <span className="text-[10px] text-[var(--accent)] font-medium">{day}</span>
                    <CalendarCheck size={18} color="var(--accent)" />
                    <span className="text-[10px] text-[var(--text-secondary)]">
                      {["2:00pm", "10:30am", "4:00pm"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
