"use client";
import { useState } from "react";
import { useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "STARTER",
    monthlyPrice: 290,
    annualPrice: 232,
    description: "For small teams testing AI outbound",
    cta: "Get Started",
    ctaVariant: "outline" as const,
    popular: false,
    features: [
      "2,000 contacts/month",
      "Email sequences only",
      "Basic personalisation",
      "CRM sync (HubSpot or Salesforce)",
      "Email support",
    ],
  },
  {
    name: "GROWTH",
    monthlyPrice: 690,
    annualPrice: 552,
    description: "For teams scaling pipeline seriously",
    cta: "Get Started",
    ctaVariant: "primary" as const,
    popular: true,
    features: [
      "10,000 contacts/month",
      "Email + LinkedIn sequences",
      "Deep AI personalisation",
      "All CRM integrations",
      "Meeting booking automation",
      "Analytics dashboard",
      "Slack support",
    ],
  },
  {
    name: "ENTERPRISE",
    monthlyPrice: null,
    annualPrice: null,
    description: "For high-volume sales organisations",
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
    popular: false,
    features: [
      "Unlimited contacts",
      "Custom AI model fine-tuning",
      "Dedicated success manager",
      "SLA + SSO + SCIM",
      "Custom API access",
      "Onboarding & training",
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="py-[160px] px-6 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto">
        <SectionLabel className="mb-8">Pricing</SectionLabel>

        <h2
          className="text-[clamp(32px,4.5vw,56px)] leading-[1.1] mb-4 text-[var(--text-primary)]"
          style={{ fontFamily: "var(--font-instrument-serif, Georgia, serif)" }}
        >
          Simple pricing. <em>Scales with pipeline.</em>
        </h2>
        <p className="text-[15px] text-[var(--text-secondary)] mb-12">
          Starting at 2,000 contacts/month. Price grows with your results.
        </p>

        {/* Toggle */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className="text-[14px]"
            style={{ color: annual ? "var(--text-tertiary)" : "var(--text-primary)" }}
          >
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className="relative w-12 h-6 rounded-full transition-colors duration-200"
            style={{ background: annual ? "var(--accent)" : "var(--surface-2)", border: "1px solid var(--border)" }}
          >
            <span
              className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-200 flex items-center justify-center"
              style={{ left: annual ? "calc(100% - 22px)" : "2px" }}
            />
          </button>
          <span
            className="text-[14px] flex items-center gap-2"
            style={{ color: annual ? "var(--text-primary)" : "var(--text-tertiary)" }}
          >
            Annual
            <AnimatePresence>
              {annual && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                  style={{ background: "var(--accent)", color: "#000" }}
                >
                  20% off
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.1,
                duration: 0.55,
                ease: "easeOut",
              }}
              style={{ willChange: "transform" }}
            >
              <div
                className="rounded-xl border p-7 h-full flex flex-col gap-6 relative"
                style={{
                  background: plan.popular ? "var(--surface-2)" : "var(--surface)",
                  borderColor: plan.popular ? "var(--accent)" : "var(--border)",
                  boxShadow: plan.popular ? "0 0 40px var(--accent-glow)" : "none",
                }}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{ background: "var(--accent)", color: "#000" }}
                  >
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <p
                    className="text-[11px] font-semibold tracking-[0.2em] mb-3"
                    style={{ color: plan.popular ? "var(--accent)" : "var(--text-tertiary)" }}
                  >
                    {plan.name}
                  </p>

                  <div className="mb-2">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={annual ? "annual" : "monthly"}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-baseline gap-1"
                      >
                        {plan.monthlyPrice ? (
                          <>
                            <span
                              className="text-[44px] font-semibold"
                              style={{
                                fontFamily: "var(--font-instrument-serif, Georgia, serif)",
                                color: "var(--text-primary)",
                              }}
                            >
                              ${annual ? plan.annualPrice : plan.monthlyPrice}
                            </span>
                            <span className="text-[14px] text-[var(--text-secondary)]">/mo</span>
                          </>
                        ) : (
                          <span
                            className="text-[44px] font-semibold"
                            style={{
                              fontFamily: "var(--font-instrument-serif, Georgia, serif)",
                              color: "var(--text-primary)",
                            }}
                          >
                            Custom
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <p className="text-[13px] text-[var(--text-secondary)]">{plan.description}</p>
                </div>

                <div className="flex flex-col gap-3 flex-1">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          background: plan.popular ? "var(--accent-dim)" : "var(--surface-2)",
                        }}
                      >
                        <Check
                          size={10}
                          color={plan.popular ? "var(--accent)" : "var(--text-secondary)"}
                          strokeWidth={3}
                        />
                      </div>
                      <span className="text-[13px] text-[var(--text-secondary)]">{f}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant={plan.ctaVariant}
                  href="#final-cta"
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
