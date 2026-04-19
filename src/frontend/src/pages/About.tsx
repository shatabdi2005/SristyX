import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BarChart3,
  Calendar,
  CheckCircle,
  Code2,
  Globe,
  Rocket,
  Search,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

/* ─── animation variants ────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: (i as number) * 0.1,
      ease: "easeOut" as const,
    },
  }),
};
const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: (i as number) * 0.12,
      ease: "easeOut" as const,
    },
  }),
};
const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: (i as number) * 0.12,
      ease: "easeOut" as const,
    },
  }),
};

/* ─── data ─────────────────────────────────────────────────────── */
const features = [
  {
    icon: Search,
    title: "Smart Discovery",
    desc: "Powerful search and filters to find the perfect event by category, date, location, and seat availability in seconds.",
  },
  {
    icon: Calendar,
    title: "Instant Creation",
    desc: "Launch full-featured events in minutes — set capacity, define workflows, configure approvals, and go live instantly.",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    desc: "Organizer, Participant, and Judge roles — each with tailored dashboards, permissions, and purpose-built workflows.",
  },
  {
    icon: Shield,
    title: "Approval Workflows",
    desc: "Choose open or manual-approval registration. Vet participants with custom questions before confirming their seat.",
  },
  {
    icon: Award,
    title: "Live Judging",
    desc: "Judges score participants in real time. Leaderboards update live and winners are celebrated on the platform.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    desc: "Real-time stats on registrations, approval rates, capacity utilization, and attendee engagement data.",
  },
];

const steps = [
  {
    num: "01",
    title: "Discover Events",
    desc: "Browse hundreds of hackathons, conferences, workshops, and competitions filtered to your interests.",
  },
  {
    num: "02",
    title: "Register & Apply",
    desc: "Complete our multi-step form — personal info, portfolio links, and payment verification in under 5 minutes.",
  },
  {
    num: "03",
    title: "Get Approved",
    desc: "Organizers review your profile and confirm your seat. Track status live in your personal dashboard.",
  },
];

const techStack = [
  {
    label: "React 19",
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.3)",
  },
  {
    label: "TypeScript",
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.3)",
  },
  {
    label: "Tailwind CSS",
    color: "#38bdf8",
    bg: "rgba(56,189,248,0.1)",
    border: "rgba(56,189,248,0.3)",
  },
  {
    label: "Framer Motion",
    color: "#c084fc",
    bg: "rgba(192,132,252,0.1)",
    border: "rgba(192,132,252,0.3)",
  },
  {
    label: "Internet Computer",
    color: "#4ade80",
    bg: "rgba(34,197,94,0.12)",
    border: "rgba(34,197,94,0.3)",
  },
  {
    label: "Motoko",
    color: "#4ade80",
    bg: "rgba(34,197,94,0.12)",
    border: "rgba(34,197,94,0.3)",
  },
  {
    label: "React Query",
    color: "#fbbf24",
    bg: "rgba(251,191,36,0.1)",
    border: "rgba(251,191,36,0.3)",
  },
  {
    label: "shadcn/ui",
    color: "#e5e7eb",
    bg: "rgba(229,231,235,0.07)",
    border: "rgba(229,231,235,0.15)",
  },
];

const stats = [
  { value: "500+", label: "Events Hosted" },
  { value: "12K+", label: "Participants" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "50+", label: "Partner Orgs" },
];

/* ─── component ─────────────────────────────────────────────────── */
export default function About() {
  return (
    <main
      data-ocid="about.page"
      className="min-h-screen"
      style={{ background: "#080d1a" }}
    >
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden dot-grid">
        {/* glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(34,197,94,0.12) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full"
            style={{
              background:
                "radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8"
            style={{
              background: "rgba(34,197,94,0.1)",
              color: "#4ade80",
              border: "1px solid rgba(34,197,94,0.25)",
            }}
          >
            <Rocket size={13} />
            The future of event management
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-6xl md:text-8xl font-display font-bold mb-6 leading-none tracking-tight"
            style={{ color: "#e5e7eb" }}
          >
            About <span className="gradient-text">SristyX</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#9ca3af" }}
          >
            A decentralized event management platform uniting organizers,
            participants, and judges — empowering communities to host, compete,
            and grow.
          </motion.p>

          {/* stats row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass-card rounded-2xl px-6 py-5 text-center"
              >
                <p className="text-3xl font-display font-bold gradient-text mb-1">
                  {s.value}
                </p>
                <p
                  className="text-xs font-medium uppercase tracking-widest"
                  style={{ color: "#6b7280" }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Mission ────────────────────────────────────────────────── */}
      <section className="section-alt py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              <p
                className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: "#22c55e" }}
              >
                Our Mission
              </p>
              <h2
                className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight"
                style={{ color: "#e5e7eb" }}
              >
                Connecting every{" "}
                <span className="gradient-text">great event</span> to the right
                people
              </h2>
              <div
                className="rounded-2xl p-6 mb-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(74,222,128,0.04))",
                  borderLeft: "3px solid #22c55e",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderLeftWidth: "3px",
                }}
              >
                <p className="leading-relaxed" style={{ color: "#d1d5db" }}>
                  SristyX exists to remove friction from event management.
                  Whether you're running a global hackathon, an academic
                  conference, or a local tech meetup — our platform gives
                  organizers, participants, and judges the tools they need to
                  create meaningful experiences together.
                </p>
              </div>
              <p
                className="leading-relaxed text-sm"
                style={{ color: "#9ca3af" }}
              >
                Built on the Internet Computer blockchain — a decentralized
                network providing cloud-level speed with Web3 permanence. Your
                event data lives on-chain and is globally distributed, forever.
              </p>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              className="space-y-4"
            >
              {[
                {
                  icon: CheckCircle,
                  title: "Inclusivity First",
                  desc: "Every talented individual deserves access to opportunities regardless of background or geography.",
                },
                {
                  icon: Globe,
                  title: "Radical Transparency",
                  desc: "On-chain data and open workflows mean organizers and participants always know exactly what to expect.",
                },
                {
                  icon: Zap,
                  title: "Built to Scale",
                  desc: "From 10 attendees to 10,000 — our infrastructure scales without compromise or configuration changes.",
                },
              ].map((v, i) => (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i * 0.15}
                  className="glass-card-hover rounded-2xl p-6 flex gap-4 items-start"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(34,197,94,0.12)",
                      border: "1px solid rgba(34,197,94,0.2)",
                    }}
                  >
                    <v.icon size={20} style={{ color: "#22c55e" }} />
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-base mb-1"
                      style={{ color: "#e5e7eb" }}
                    >
                      {v.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#9ca3af" }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Features Grid ──────────────────────────────────────────── */}
      <section className="py-28" style={{ background: "#080d1a" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "#22c55e" }}
            >
              Platform Features
            </p>
            <h2
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              style={{ color: "#e5e7eb" }}
            >
              Everything you need to run{" "}
              <span className="gradient-text">great events</span>
            </h2>
            <p className="max-w-xl mx-auto" style={{ color: "#9ca3af" }}>
              Built from the ground up for modern event organizers,
              participants, and judges.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.08}
                className="glass-card-hover rounded-2xl p-7 group"
                data-ocid={`about.feature.item.${i + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-smooth group-hover:scale-110"
                  style={{
                    background: "rgba(34,197,94,0.1)",
                    border: "1px solid rgba(34,197,94,0.2)",
                  }}
                >
                  <f.icon size={24} style={{ color: "#22c55e" }} />
                </div>
                <h3
                  className="font-semibold text-lg mb-3"
                  style={{ color: "#e5e7eb" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#9ca3af" }}
                >
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Steps ──────────────────────────────────────────── */}
      <section className="section-alt py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "#22c55e" }}
            >
              How It Works
            </p>
            <h2
              className="text-4xl md:text-5xl font-display font-bold mb-4"
              style={{ color: "#e5e7eb" }}
            >
              Three steps to your{" "}
              <span className="gradient-text">next opportunity</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* connecting dashes */}
            <div
              className="hidden md:block absolute top-16 left-[calc(33%+1rem)] right-[calc(33%+1rem)] h-px pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(34,197,94,0.4), rgba(34,197,94,0.4), transparent)",
              }}
            />

            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i * 0.18}
                className="relative glass-card-hover rounded-2xl p-8 text-center"
                data-ocid={`about.step.item.${i + 1}`}
              >
                {/* big number */}
                <div
                  className="text-7xl font-display font-black mb-5 leading-none select-none"
                  style={{
                    color: "rgba(34,197,94,0.12)",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {s.num}
                </div>
                {/* circle number overlay */}
                <div className="-mt-14 mb-6 flex justify-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{
                      background: "linear-gradient(135deg, #22c55e, #16a34a)",
                      color: "#071a10",
                      boxShadow: "0 4px 20px rgba(34,197,94,0.4)",
                    }}
                  >
                    {i + 1}
                  </div>
                </div>
                <h3
                  className="font-bold text-xl mb-3"
                  style={{ color: "#e5e7eb" }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#9ca3af" }}
                >
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ─────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: "#080d1a" }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "#22c55e" }}
            >
              Built With
            </p>
            <h2
              className="text-4xl font-display font-bold mb-4"
              style={{ color: "#e5e7eb" }}
            >
              Modern <span className="gradient-text">tech stack</span>
            </h2>
            <p className="max-w-lg mx-auto" style={{ color: "#9ca3af" }}>
              Best of Web2 developer experience with Web3 reliability and
              permanence.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {techStack.map((t, i) => (
              <motion.span
                key={t.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-default"
                style={{
                  color: t.color,
                  background: t.bg,
                  border: `1px solid ${t.border}`,
                }}
                data-ocid={`about.tech.item.${i + 1}`}
              >
                <Code2 size={14} />
                {t.label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Creator Card ───────────────────────────────────────────── */}
      <section className="section-alt py-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: "#22c55e" }}
            >
              The Creator
            </p>
            <h2
              className="text-4xl font-display font-bold"
              style={{ color: "#e5e7eb" }}
            >
              Built with <span className="gradient-text">passion</span>
            </h2>
          </motion.div>

          <div className="flex justify-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-10 max-w-md w-full text-center"
              data-ocid="about.creator.card"
            >
              <div className="relative inline-block mb-6">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                  style={{
                    background:
                      "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                    boxShadow: "0 0 40px rgba(34,197,94,0.4)",
                  }}
                >
                  <span
                    className="text-3xl font-display font-bold"
                    style={{ color: "#071a10" }}
                  >
                    S
                  </span>
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: "#22c55e" }}
                >
                  <Star size={14} style={{ color: "#071a10" }} fill="#071a10" />
                </div>
              </div>

              <h3
                className="text-2xl font-display font-bold mb-1"
                style={{ color: "#e5e7eb" }}
              >
                SristyX Team
              </h3>
              <p
                className="text-sm font-medium mb-4"
                style={{ color: "#22c55e" }}
              >
                Full-Stack Engineers
              </p>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "#9ca3af" }}
              >
                Passionate builders crafting decentralized tools that empower
                communities. We believe great events deserve great
                infrastructure.
              </p>

              <div className="flex justify-center gap-3">
                {["🚀 Innovators", "⚡ Fast Builders", "🌐 Web3 Native"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: "rgba(34,197,94,0.08)",
                        color: "#4ade80",
                        border: "1px solid rgba(34,197,94,0.2)",
                      }}
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: "#080d1a" }}>
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative rounded-3xl p-16 text-center overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(17,26,48,0.98) 0%, rgba(10,18,36,1) 100%)",
              border: "1px solid rgba(34,197,94,0.2)",
              boxShadow:
                "0 20px 80px rgba(0,0,0,0.6), 0 0 60px rgba(34,197,94,0.08)",
            }}
          >
            {/* decorative glow */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse, rgba(34,197,94,0.15) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full -translate-y-1/2 translate-x-1/2"
                style={{
                  background:
                    "radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 70%)",
                }}
              />
            </div>

            <div className="relative z-10">
              <p
                className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                style={{ color: "#22c55e" }}
              >
                Get Started
              </p>
              <h2
                className="text-5xl md:text-6xl font-display font-bold mb-5 leading-tight"
                style={{ color: "#e5e7eb" }}
              >
                Join <span className="gradient-text">SristyX</span> Today
              </h2>
              <p
                className="text-lg max-w-xl mx-auto mb-10"
                style={{ color: "#9ca3af" }}
              >
                Discover hackathons, pitch competitions, workshops, and more.
                Your next big opportunity is one click away.
              </p>

              <Button
                asChild
                size="lg"
                className="btn-primary px-10 py-4 text-base rounded-xl"
                data-ocid="about.browse_events_button"
              >
                <Link to="/events">Browse Events →</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
