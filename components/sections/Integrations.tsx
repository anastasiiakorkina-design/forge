"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

const innerRing = [
  { name: "Salesforce", abbr: "SF", color: "#00A1E0" },
  { name: "HubSpot", abbr: "HS", color: "#FF7A59" },
  { name: "Gmail", abbr: "GM", color: "#EA4335" },
  { name: "Outlook", abbr: "OL", color: "#0078D4" },
];

const outerRing = [
  { name: "LinkedIn", abbr: "LI", color: "#0A66C2" },
  { name: "Slack", abbr: "SL", color: "#4A154B" },
  { name: "Zapier", abbr: "ZP", color: "#FF4A00" },
  { name: "Clay", abbr: "CL", color: "#8B5CF6" },
  { name: "Pipedrive", abbr: "PD", color: "#27AE60" },
  { name: "Apollo", abbr: "AP", color: "#6366F1" },
];

const integrationGroups = [
  {
    label: "CRM & Sales",
    items: ["Salesforce", "HubSpot", "Pipedrive", "Close", "Copper"],
  },
  {
    label: "Communication",
    items: ["Gmail", "Outlook", "LinkedIn", "WhatsApp", "Slack"],
  },
  {
    label: "Enrichment",
    items: ["Apollo", "Clay", "Clearbit", "ZoomInfo"],
  },
  {
    label: "Calendar",
    items: ["Google Calendar", "Calendly", "Cal.com"],
  },
];

function OrbitIcon({
  abbr,
  color,
  radius,
  startAngle,
  duration,
  clockwise,
  size = 36,
}: {
  abbr: string;
  color: string;
  radius: number;
  startAngle: number;
  duration: number;
  clockwise: boolean;
  size?: number;
}) {
  const halfSize = size / 2;

  return (
    <div
      className="absolute"
      style={{
        top: "50%",
        left: "50%",
        width: size,
        height: size,
        marginTop: -halfSize,
        marginLeft: -halfSize,
        animation: `${clockwise ? "orbit-cw" : "orbit-ccw"} ${duration}s linear infinite`,
        ["--r" as string]: `${radius}px`,
        transform: `rotate(${startAngle}deg) translateX(${radius}px) rotate(${-startAngle}deg)`,
      }}
    >
      <div
        className="w-full h-full rounded-full flex items-center justify-center text-[10px] font-bold border"
        style={{
          background: color + "22",
          borderColor: color + "55",
          color,
          fontSize: size < 36 ? 9 : 11,
        }}
      >
        {abbr}
      </div>
    </div>
  );
}

export default function Integrations() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="integrations" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">Integrations</SectionLabel>

        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-4 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Plugs into your stack. <em>Day one.</em>
        </h2>
        <p className="text-[15px] text-[var(--text-secondary)] mb-16">
          Native integrations with every tool your team already uses.
        </p>

        {/* Orbit diagram */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center mb-20"
        >
          <div className="relative" style={{ width: 320, height: 320 }}>
            {/* Orbit rings */}
            <div
              className="absolute rounded-full border border-[var(--border)]"
              style={{
                width: 180,
                height: 180,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
            <div
              className="absolute rounded-full border border-[var(--border)]"
              style={{
                width: 300,
                height: 300,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />

            {/* Center logo */}
            <div
              className="absolute rounded-xl border flex flex-col items-center justify-center gap-1"
              style={{
                width: 56,
                height: 56,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                background: "var(--surface-2)",
                borderColor: "var(--accent)",
                zIndex: 10,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <path d="M4 4h20v8H12v4h12v8H4v-8h12v-4H4V4z" fill="var(--accent)" />
              </svg>
            </div>

            {/* Inner ring — clockwise 20s */}
            {innerRing.map((item, i) => (
              <OrbitIcon
                key={item.name}
                abbr={item.abbr}
                color={item.color}
                radius={90}
                startAngle={(i / innerRing.length) * 360}
                duration={20}
                clockwise={true}
                size={36}
              />
            ))}

            {/* Outer ring — counter-clockwise 30s */}
            {outerRing.map((item, i) => (
              <OrbitIcon
                key={item.name}
                abbr={item.abbr}
                color={item.color}
                radius={150}
                startAngle={(i / outerRing.length) * 360}
                duration={30}
                clockwise={false}
                size={32}
              />
            ))}
          </div>
        </motion.div>

        {/* Integration list */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrationGroups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
            >
              <p
                className="text-[10px] font-semibold tracking-[0.15em] mb-3"
                style={{ color: "var(--text-tertiary)" }}
              >
                {group.label.toUpperCase()}
              </p>
              <div className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
