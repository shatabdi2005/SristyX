import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle,
  CreditCard,
  Globe,
  Lock,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import EventCard from "../components/EventCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useEvents } from "../hooks/useEvents";

const features = [
  {
    icon: Globe,
    title: "Event Discovery",
    description:
      "Browse and search upcoming hackathons, conferences, and workshops filtered by category, date, and capacity.",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
  },
  {
    icon: Zap,
    title: "Multi-step Registration",
    description:
      "Guided 3-step flow: personal info → portfolio & skills → payment. Clean UX with inline validation.",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.08)",
  },
  {
    icon: BarChart3,
    title: "Organizer Dashboard",
    description:
      "Live stats on registrations, approvals, and pending reviews. Full command center for event managers.",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
  },
  {
    icon: TrendingUp,
    title: "Real-time Capacity",
    description:
      "Set seat limits, track fills in real time, and auto-close events when full. No overbooking ever.",
    color: "#34d399",
    bg: "rgba(52,211,153,0.08)",
  },
  {
    icon: Shield,
    title: "Role-based Access",
    description:
      "Organizers, Participants, and Judges each get a tailored experience with the right tools and permissions.",
    color: "#c084fc",
    bg: "rgba(192,132,252,0.08)",
  },
  {
    icon: Lock,
    title: "Approval Workflow",
    description:
      "Review portfolios, GitHub links, and payment screenshots before approving or rejecting applicants.",
    color: "#fb923c",
    bg: "rgba(251,146,60,0.08)",
  },
];

const steps = [
  {
    step: "01",
    title: "Discover Events",
    description:
      "Browse upcoming hackathons, workshops, and conferences. Filter by category, date, or available seats.",
    icon: Globe,
    color: "#22c55e",
  },
  {
    step: "02",
    title: "Register & Apply",
    description:
      "Submit your profile, portfolio links, skills, and payment details through our guided multi-step form.",
    icon: Users,
    color: "#60a5fa",
  },
  {
    step: "03",
    title: "Get Approved",
    description:
      "Organizers review your submission and confirm your spot. Track your status live on your dashboard.",
    icon: CheckCircle,
    color: "#4ade80",
  },
];

const roles = [
  {
    title: "Organizer",
    tagline: "Create. Manage. Grow.",
    color: "#22c55e",
    borderColor: "rgba(34,197,94,0.25)",
    icon: Calendar,
    description:
      "Launch events with full control over capacity, registration type, and applicant approval. Get real-time analytics on registrations.",
    features: [
      "Event creation & editing",
      "Registration approval controls",
      "Live analytics dashboard",
    ],
  },
  {
    title: "Participant",
    tagline: "Discover. Apply. Attend.",
    color: "#60a5fa",
    borderColor: "rgba(96,165,250,0.25)",
    icon: Users,
    description:
      "Find the perfect event, register in minutes, and track your application status through every stage — from pending to approved.",
    features: [
      "Smart event discovery",
      "Multi-step registration",
      "Real-time status tracking",
    ],
  },
  {
    title: "Judge",
    tagline: "Evaluate. Score. Impact.",
    color: "#c084fc",
    borderColor: "rgba(192,132,252,0.25)",
    icon: Star,
    description:
      "Review hackathon submissions, evaluate participants with structured criteria, and share your expertise with the community.",
    features: [
      "Submission review panel",
      "Structured scoring tools",
      "Community impact reporting",
    ],
  },
];

const stats = [
  { label: "Events Available", value: "10+", icon: Calendar, color: "#22c55e" },
  {
    label: "Active Participants",
    value: "200+",
    icon: Users,
    color: "#60a5fa",
  },
  { label: "Seats Available", value: "100+", icon: Sparkles, color: "#4ade80" },
];

export default function Home() {
  const { data: events, isLoading } = useEvents();
  const featuredEvents = events?.slice(0, 3) ?? [];

  return (
    <div className="flex flex-col">
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden min-h-screen flex items-center"
        style={{
          background:
            "linear-gradient(160deg, #050d1f 0%, #0a1428 40%, #071620 100%)",
        }}
        data-ocid="hero.section"
      >
        {/* Background layers */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Primary green orb */}
          <motion.div
            animate={{ scale: [1, 1.18, 1], opacity: [0.06, 0.13, 0.06] }}
            transition={{
              duration: 9,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="absolute -top-24 -left-24 w-[700px] h-[700px] rounded-full blur-[120px]"
            style={{
              background:
                "radial-gradient(circle, #22c55e 0%, transparent 70%)",
            }}
          />
          {/* Blue accent orb */}
          <motion.div
            animate={{ scale: [1, 1.22, 1], opacity: [0.04, 0.09, 0.04] }}
            transition={{
              duration: 11,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 3,
            }}
            className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, #3b82f6 0%, transparent 70%)",
            }}
          />
          {/* Purple mid orb */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.03, 0.06, 0.03] }}
            transition={{
              duration: 13,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 6,
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[80px]"
            style={{
              background:
                "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
            }}
          />
          {/* Dot grid */}
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(34,197,94,0.8) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Gradient overlay bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-64"
            style={{
              background:
                "linear-gradient(to top, #080d1a 0%, transparent 100%)",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-32 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Text content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
                style={{
                  border: "1px solid rgba(34,197,94,0.35)",
                  background: "rgba(34,197,94,0.07)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "#22c55e",
                    boxShadow: "0 0 8px #22c55e",
                  }}
                />
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#4ade80" }}
                >
                  Premium Event Management Platform
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.05] mb-6"
              >
                <span style={{ color: "#f1f5f9" }}>Discover &</span>
                <br />
                <span style={{ color: "#f1f5f9" }}>Join</span>{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #22c55e 0%, #4ade80 50%, #86efac 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Amazing
                </span>
                <br />
                <span style={{ color: "#f1f5f9" }}>Events</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
                style={{ color: "#94a3b8" }}
              >
                SristyX powers the full lifecycle of tech events — hackathons,
                conferences, workshops — with multi-role management, approval
                workflows, and real-time capacity tracking.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-4 mb-14"
              >
                <Link to="/events">
                  <motion.button
                    type="button"
                    whileHover={{
                      scale: 1.04,
                      boxShadow: "0 0 40px rgba(34,197,94,0.45)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    data-ocid="hero.browse_events_button"
                    className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold text-base"
                    style={{
                      background:
                        "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                      color: "#071a10",
                      boxShadow:
                        "0 0 28px rgba(34,197,94,0.35), 0 4px 16px rgba(0,0,0,0.4)",
                    }}
                  >
                    Browse Events
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link to="/dashboard">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    data-ocid="hero.view_dashboard_button"
                    className="flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold text-base"
                    style={{
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#e2e8f0",
                      background: "rgba(255,255,255,0.05)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <BarChart3
                      className="w-5 h-5"
                      style={{ color: "#22c55e" }}
                    />
                    View Dashboard
                  </motion.button>
                </Link>
              </motion.div>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="flex flex-wrap gap-8 pt-8"
                style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
              >
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `${stat.color}12`,
                        border: `1px solid ${stat.color}25`,
                      }}
                    >
                      <stat.icon
                        className="w-4 h-4"
                        style={{ color: stat.color }}
                      />
                    </div>
                    <div>
                      <div
                        className="text-2xl font-bold font-display leading-none"
                        style={{ color: stat.color }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-xs mt-0.5"
                        style={{ color: "#64748b" }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right — Floating UI cards */}
            <div className="hidden lg:flex flex-col gap-4 relative">
              {/* Main approval card */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="rounded-2xl p-6"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(10,16,32,0.98) 100%)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  boxShadow:
                    "0 32px 80px rgba(0,0,0,0.6), 0 0 48px rgba(34,197,94,0.06)",
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(34,197,94,0.12)",
                      border: "1px solid rgba(34,197,94,0.25)",
                    }}
                  >
                    <CheckCircle
                      className="w-5 h-5"
                      style={{ color: "#22c55e" }}
                    />
                  </div>
                  <div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: "#f1f5f9" }}
                    >
                      Registration Approved
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "#64748b" }}
                    >
                      AI Hackathon 2026 · just now
                    </div>
                  </div>
                  <div
                    className="ml-auto px-2.5 py-1 rounded-full text-[11px] font-bold"
                    style={{
                      background: "rgba(34,197,94,0.12)",
                      color: "#4ade80",
                      border: "1px solid rgba(34,197,94,0.3)",
                    }}
                  >
                    ✓ Approved
                  </div>
                </div>
                <div
                  className="text-xs leading-relaxed mb-5"
                  style={{ color: "#64748b" }}
                >
                  Your registration has been reviewed and confirmed. Check your
                  dashboard for the event schedule and participant kit.
                </div>
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="flex justify-between items-center text-xs mb-3"
                    style={{ color: "#64748b" }}
                  >
                    <span>Seat capacity</span>
                    <span style={{ color: "#4ade80" }}>62 / 100 filled</span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "62%" }}
                      transition={{
                        duration: 1.2,
                        delay: 0.8,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #22c55e, #4ade80)",
                      }}
                    />
                  </div>
                </div>
              </motion.div>

              {/* Payment verified card */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="rounded-2xl p-5 ml-8"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(10,16,32,0.98) 100%)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(96,165,250,0.2)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: "rgba(96,165,250,0.12)",
                      border: "1px solid rgba(96,165,250,0.25)",
                    }}
                  >
                    <CreditCard
                      className="w-4 h-4"
                      style={{ color: "#60a5fa" }}
                    />
                  </div>
                  <div className="flex-1">
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "#f1f5f9" }}
                    >
                      Payment Verified
                    </div>
                    <div
                      className="text-xs font-mono mt-0.5"
                      style={{ color: "#64748b" }}
                    >
                      UTR: TXN2026041900123
                    </div>
                  </div>
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: "#22c55e",
                      boxShadow: "0 0 6px #22c55e",
                    }}
                  />
                </div>
              </motion.div>

              {/* Event count card */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.75 }}
                className="rounded-2xl p-5"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34,197,94,0.1) 0%, rgba(22,163,74,0.08) 100%)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(34,197,94,0.25)",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div
                      className="text-xs font-semibold uppercase tracking-wider mb-1"
                      style={{ color: "#4ade80" }}
                    >
                      New Registrations Today
                    </div>
                    <div
                      className="text-3xl font-bold font-display"
                      style={{ color: "#f1f5f9" }}
                    >
                      +24
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                    style={{
                      background: "rgba(34,197,94,0.15)",
                      color: "#4ade80",
                    }}
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    +18%
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Events ── */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(180deg, #080d1a 0%, #0a1220 100%)",
        }}
        data-ocid="featured_events.section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "#22c55e",
                    boxShadow: "0 0 6px #22c55e",
                  }}
                />
                <p
                  className="text-sm font-bold tracking-widest uppercase"
                  style={{ color: "#22c55e" }}
                >
                  Live Now
                </p>
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold font-display leading-tight"
                style={{ color: "#f1f5f9" }}
              >
                Featured Events
              </h2>
              <p className="mt-3 text-base" style={{ color: "#64748b" }}>
                Handpicked opportunities you don't want to miss
              </p>
            </div>
            <Link
              to="/events"
              data-ocid="featured_events.view_all_link"
              className="hidden md:flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-xl transition-all"
              style={{
                color: "#22c55e",
                border: "1px solid rgba(34,197,94,0.25)",
                background: "rgba(34,197,94,0.05)",
              }}
            >
              View all events <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : featuredEvents.length === 0 ? (
            <div
              className="text-center py-20 rounded-2xl"
              style={{
                border: "1px dashed rgba(255,255,255,0.07)",
                color: "#64748b",
              }}
              data-ocid="featured_events.empty_state"
            >
              <Calendar
                className="w-14 h-14 mx-auto mb-4 opacity-20"
                style={{ color: "#22c55e" }}
              />
              <p
                className="font-semibold text-base"
                style={{ color: "#94a3b8" }}
              >
                Events are loading…
              </p>
              <p className="text-sm mt-2">
                Seed data is initializing in the background.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map((event, i) => (
                <EventCard key={event.id.toString()} event={event} index={i} />
              ))}
            </div>
          )}

          <div className="flex justify-center mt-8 md:hidden">
            <Link to="/events" data-ocid="featured_events.view_all_mobile_link">
              <button
                type="button"
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold"
                style={{
                  color: "#22c55e",
                  border: "1px solid rgba(34,197,94,0.3)",
                  background: "rgba(34,197,94,0.05)",
                }}
              >
                View all events <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(180deg, #0a1220 0%, #0d1830 100%)",
        }}
        data-ocid="features.section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p
              className="text-sm font-bold tracking-widest uppercase mb-4"
              style={{ color: "#22c55e" }}
            >
              Platform Capabilities
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold font-display mb-5 leading-tight"
              style={{ color: "#f1f5f9" }}
            >
              Everything You Need to Run
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #22c55e, #4ade80)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                World-Class Events
              </span>
            </h2>
            <p
              className="max-w-xl mx-auto text-base leading-relaxed"
              style={{ color: "#64748b" }}
            >
              A complete toolkit built for organizers, participants, and judges
              — manage events end-to-end without complexity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="rounded-2xl p-6 group cursor-default"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(14,20,38,0.95) 0%, rgba(10,16,30,0.98) 100%)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                data-ocid={`feature.item.${i + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: feature.bg,
                    border: `1px solid ${feature.color}20`,
                  }}
                >
                  <feature.icon
                    className="w-5 h-5"
                    style={{ color: feature.color }}
                  />
                </div>
                <h3
                  className="font-bold font-display text-base mb-2.5"
                  style={{ color: "#f1f5f9" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#64748b" }}
                >
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #0d1830 0%, #0a1428 100%)",
        }}
        data-ocid="how_it_works.section"
      >
        {/* Green radial glow top-center */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center top, rgba(34,197,94,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p
              className="text-sm font-bold tracking-widest uppercase mb-4"
              style={{ color: "#22c55e" }}
            >
              Simple Process
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold font-display mb-5"
              style={{ color: "#f1f5f9" }}
            >
              How SristyX Works
            </h2>
            <p
              className="max-w-md mx-auto text-base"
              style={{ color: "#64748b" }}
            >
              From discovering events to getting your seat confirmed — three
              simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Arrow connectors */}
            <div className="hidden md:block absolute top-[52px] left-[calc(33%+24px)] right-[calc(33%+24px)] h-px">
              <div
                className="w-full h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(34,197,94,0.4) 0%, transparent 50%, rgba(34,197,94,0.4) 100%)",
                }}
              />
            </div>

            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative text-center"
                data-ocid={`how_it_works.step.${i + 1}`}
              >
                {/* Number circle */}
                <div
                  className="w-[104px] h-[104px] rounded-2xl flex flex-col items-center justify-center mx-auto mb-7 relative z-10"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(14,20,38,0.98) 0%, rgba(10,16,30,1) 100%)",
                    border: `2px solid ${step.color}35`,
                    boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 24px ${step.color}10`,
                  }}
                >
                  <step.icon
                    className="w-7 h-7 mb-1"
                    style={{ color: step.color }}
                  />
                  <span
                    className="text-xs font-bold font-display"
                    style={{ color: `${step.color}80` }}
                  >
                    Step {step.step}
                  </span>
                </div>

                <h3
                  className="text-xl font-bold font-display mb-3"
                  style={{ color: "#f1f5f9" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-xs mx-auto"
                  style={{ color: "#64748b" }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── User Roles ── */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(180deg, #0a1428 0%, #080d1a 100%)",
        }}
        data-ocid="roles.section"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p
              className="text-sm font-bold tracking-widest uppercase mb-4"
              style={{ color: "#22c55e" }}
            >
              Role-based Platform
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold font-display mb-5"
              style={{ color: "#f1f5f9" }}
            >
              Built for Every Role
            </h2>
            <p
              className="max-w-md mx-auto text-base"
              style={{ color: "#64748b" }}
            >
              Every role on SristyX gets a dedicated, optimized experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="rounded-2xl p-8 flex flex-col"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(14,20,38,0.98) 0%, rgba(10,16,30,1) 100%)",
                  border: `1px solid ${role.borderColor}`,
                  boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
                }}
                data-ocid={`role.item.${i + 1}`}
              >
                {/* Icon + title */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{
                    background: `${role.color}10`,
                    border: `1px solid ${role.color}30`,
                  }}
                >
                  <role.icon
                    className="w-7 h-7"
                    style={{ color: role.color }}
                  />
                </div>

                <div className="mb-1">
                  <h3
                    className="text-xl font-bold font-display"
                    style={{ color: role.color }}
                  >
                    {role.title}
                  </h3>
                  <p
                    className="text-xs font-semibold tracking-wider uppercase mt-0.5"
                    style={{ color: `${role.color}60` }}
                  >
                    {role.tagline}
                  </p>
                </div>

                <p
                  className="text-sm leading-relaxed my-5"
                  style={{ color: "#64748b" }}
                >
                  {role.description}
                </p>

                <ul className="space-y-2.5 mt-auto">
                  {role.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm"
                      style={{ color: "#94a3b8" }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: `${role.color}12` }}
                      >
                        <CheckCircle
                          className="w-3 h-3"
                          style={{ color: role.color }}
                        />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        className="py-24"
        style={{
          background: "linear-gradient(180deg, #080d1a 0%, #050b18 100%)",
        }}
        data-ocid="cta.section"
      >
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl p-14 md:p-20 text-center overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(14,22,42,0.98) 0%, rgba(10,18,36,1) 100%)",
              border: "1px solid rgba(34,197,94,0.18)",
              boxShadow:
                "0 40px 120px rgba(0,0,0,0.7), 0 0 60px rgba(34,197,94,0.05)",
            }}
          >
            {/* Top green glow */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-56 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center top, rgba(34,197,94,0.1) 0%, transparent 65%)",
              }}
            />
            {/* Corner accents */}
            <div
              className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at top right, rgba(34,197,94,0.07) 0%, transparent 65%)",
              }}
            />
            <div
              className="absolute bottom-0 left-0 w-48 h-48 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at bottom left, rgba(96,165,250,0.05) 0%, transparent 65%)",
              }}
            />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-7"
                style={{
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.25)",
                  color: "#4ade80",
                }}
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">
                  Start free — no setup required
                </span>
              </motion.div>

              <h2
                className="text-4xl md:text-6xl font-bold font-display mb-6 leading-tight"
                style={{ color: "#f1f5f9" }}
              >
                Ready to host your
                <br />
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #22c55e 0%, #4ade80 60%, #86efac 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  next big event?
                </span>
              </h2>

              <p
                className="max-w-lg mx-auto mb-12 text-base leading-relaxed"
                style={{ color: "#64748b" }}
              >
                Join thousands of organizers and participants on SristyX — the
                platform built for the tech community to discover, register, and
                connect.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/events">
                  <motion.button
                    type="button"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 50px rgba(34,197,94,0.5)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    data-ocid="cta.browse_events_button"
                    className="flex items-center gap-2.5 px-10 py-4 rounded-xl font-bold text-base"
                    style={{
                      background:
                        "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                      color: "#071a10",
                      boxShadow: "0 0 32px rgba(34,197,94,0.35)",
                    }}
                  >
                    Browse Events
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link to="/dashboard">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    data-ocid="cta.dashboard_button"
                    className="flex items-center gap-2.5 px-10 py-4 rounded-xl font-bold text-base"
                    style={{
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#e2e8f0",
                      background: "rgba(255,255,255,0.04)",
                    }}
                  >
                    <BarChart3
                      className="w-5 h-5"
                      style={{ color: "#22c55e" }}
                    />
                    View Dashboard
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
