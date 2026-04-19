import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Twitter, Zap } from "lucide-react";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const platformFeatures = [
  "Organizer Dashboard",
  "Participant Registration",
  "Judge Portal",
  "Approval Workflows",
  "Payment Validation",
];

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@sristyx.io", label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer
      className="w-full relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #080d1a 0%, #060b16 100%)",
        borderTop: "1px solid rgba(34,197,94,0.1)",
      }}
    >
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(34,197,94,0.4), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                  boxShadow: "0 0 16px rgba(34,197,94,0.3)",
                }}
              >
                <Zap className="w-4.5 h-4.5 text-[#071a10]" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-black font-display tracking-tight gradient-text">
                  SristyX
                </span>
                <span className="text-[9px] font-semibold text-[#22c55e]/50 tracking-[0.15em] uppercase leading-none mt-0.5">
                  Event Platform
                </span>
              </div>
            </Link>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "#64748b" }}
            >
              The premium event management platform for hackathons, conferences,
              and thriving tech communities worldwide.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "#64748b",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#22c55e";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "rgba(34,197,94,0.3)";
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(34,197,94,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "#64748b";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor =
                      "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(255,255,255,0.04)";
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-[0.12em] mb-5 font-display"
              style={{ color: "#22c55e" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-200 flex items-center gap-2 group"
                    style={{ color: "#64748b" }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-200"
                      style={{ background: "#22c55e", opacity: 0.4 }}
                    />
                    <span className="group-hover:text-[#e2e8f0] transition-colors duration-200">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-[0.12em] mb-5 font-display"
              style={{ color: "#22c55e" }}
            >
              Platform
            </h4>
            <ul className="space-y-2.5">
              {platformFeatures.map((item) => (
                <li
                  key={item}
                  className="text-sm flex items-center gap-2"
                  style={{ color: "#64748b" }}
                >
                  <span
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: "rgba(34,197,94,0.4)" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span style={{ color: "#475569" }}>
            © {year} SristyX. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "#22c55e" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#4ade80";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#22c55e";
              }}
            >
              caffeine.ai
            </a>
          </span>
          <span
            className="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide"
            style={{
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.15)",
              color: "#4ade80",
            }}
          >
            The future of event management ✦
          </span>
        </div>
      </div>
    </footer>
  );
}
