import React from "react";

const columns = [
  {
    label: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog", "API Docs"],
  },
  {
    label: "Company",
    links: ["About", "Blog", "Case Studies", "Affiliates", "Careers"],
  },
  {
    label: "Legal",
    links: ["Privacy", "Terms", "Security", "GDPR", "Cookies"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <path d="M4 4h20v8H12v4h12v8H4v-8h12v-4H4V4z" fill="var(--accent)" />
              </svg>
              <span
                className="font-semibold text-[14px] tracking-[0.1em] text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-geist, system-ui)" }}
              >
                FORGE
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-[200px] mb-6">
              The autonomous outbound engine for B2B sales teams.
            </p>
            <p className="text-[12px] text-[var(--text-tertiary)]">© 2025 FORGE, Inc.</p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.label}>
              <p
                className="text-[10px] font-semibold tracking-[0.15em] mb-4"
                style={{ color: "var(--text-tertiary)" }}
              >
                {col.label.toUpperCase()}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[var(--text-tertiary)]">
            Built for sales teams that refuse to lose deals to slow follow-up.
          </p>
          <div className="flex items-center gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[12px] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
