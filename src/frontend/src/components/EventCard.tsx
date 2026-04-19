import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Globe, Lock, Users } from "lucide-react";
import { motion } from "motion/react";
import type { EventWithSeats } from "../types";

interface EventCardProps {
  event: EventWithSeats;
  index?: number;
  showRegisterButton?: boolean;
}

const categoryGradients: Record<
  string,
  { from: string; to: string; accent: string; glow: string }
> = {
  "AI/ML": {
    from: "#5b21b6",
    to: "#3730a3",
    accent: "#a78bfa",
    glow: "rgba(139,92,246,0.35)",
  },
  Startup: {
    from: "#c2410c",
    to: "#9a3412",
    accent: "#fb923c",
    glow: "rgba(249,115,22,0.35)",
  },
  "Web Dev": {
    from: "#1d4ed8",
    to: "#0e7490",
    accent: "#60a5fa",
    glow: "rgba(59,130,246,0.35)",
  },
  Cybersecurity: {
    from: "#9f1239",
    to: "#7f1d1d",
    accent: "#f87171",
    glow: "rgba(239,68,68,0.35)",
  },
  Blockchain: {
    from: "#b45309",
    to: "#92400e",
    accent: "#fbbf24",
    glow: "rgba(245,158,11,0.35)",
  },
  "Data Science": {
    from: "#0e7490",
    to: "#0f766e",
    accent: "#22d3ee",
    glow: "rgba(6,182,212,0.35)",
  },
  "UI/UX": {
    from: "#be185d",
    to: "#7c3aed",
    accent: "#f472b6",
    glow: "rgba(244,114,182,0.35)",
  },
  Cloud: {
    from: "#0369a1",
    to: "#0284c7",
    accent: "#38bdf8",
    glow: "rgba(56,189,248,0.35)",
  },
  IoT: {
    from: "#065f46",
    to: "#0f766e",
    accent: "#34d399",
    glow: "rgba(52,211,153,0.35)",
  },
  "Game Dev": {
    from: "#6d28d9",
    to: "#be185d",
    accent: "#c084fc",
    glow: "rgba(192,132,252,0.35)",
  },
  DevOps: {
    from: "#0284c7",
    to: "#0369a1",
    accent: "#38bdf8",
    glow: "rgba(56,189,248,0.35)",
  },
  "Open Source": {
    from: "#15803d",
    to: "#065f46",
    accent: "#4ade80",
    glow: "rgba(74,222,128,0.35)",
  },
  Robotics: {
    from: "#374151",
    to: "#1f2937",
    accent: "#9ca3af",
    glow: "rgba(156,163,175,0.25)",
  },
  "AR/VR": {
    from: "#7c3aed",
    to: "#0e7490",
    accent: "#a78bfa",
    glow: "rgba(139,92,246,0.35)",
  },
  "Mobile Dev": {
    from: "#1d4ed8",
    to: "#6d28d9",
    accent: "#818cf8",
    glow: "rgba(129,140,248,0.35)",
  },
  Product: {
    from: "#b45309",
    to: "#c2410c",
    accent: "#fb923c",
    glow: "rgba(249,115,22,0.35)",
  },
  Quantum: {
    from: "#4338ca",
    to: "#6d28d9",
    accent: "#818cf8",
    glow: "rgba(129,140,248,0.35)",
  },
  "Green Tech": {
    from: "#15803d",
    to: "#0e7490",
    accent: "#4ade80",
    glow: "rgba(74,222,128,0.35)",
  },
  FinTech: {
    from: "#b45309",
    to: "#065f46",
    accent: "#fbbf24",
    glow: "rgba(245,158,11,0.35)",
  },
  Community: {
    from: "#be185d",
    to: "#6d28d9",
    accent: "#f472b6",
    glow: "rgba(244,114,182,0.35)",
  },
  "API Design": {
    from: "#0e7490",
    to: "#1d4ed8",
    accent: "#22d3ee",
    glow: "rgba(6,182,212,0.35)",
  },
};

const defaultGradient = {
  from: "#15803d",
  to: "#0f766e",
  accent: "#4ade80",
  glow: "rgba(74,222,128,0.35)",
};

function getGradient(category: string) {
  return categoryGradients[category] ?? defaultGradient;
}

function getCapacityStatus(seatsLeft: number, capacity: number) {
  if (capacity === 0)
    return {
      color: "#f87171",
      label: "Full",
      barColor: "linear-gradient(90deg, #ef4444, #dc2626)",
    };
  const pct = (seatsLeft / capacity) * 100;
  if (pct > 50)
    return {
      color: "#4ade80",
      label: `${seatsLeft} seats left`,
      barColor: "linear-gradient(90deg, #22c55e, #4ade80)",
    };
  if (pct > 20)
    return {
      color: "#fbbf24",
      label: `${seatsLeft} left`,
      barColor: "linear-gradient(90deg, #f59e0b, #fbbf24)",
    };
  return {
    color: "#f87171",
    label: `Only ${seatsLeft} left!`,
    barColor: "linear-gradient(90deg, #ef4444, #f87171)",
  };
}

export default function EventCard({
  event,
  index = 0,
  showRegisterButton = true,
}: EventCardProps) {
  const capacity = Number(event.capacity);
  const registered = Number(event.registeredCount);
  const fillPercent =
    capacity > 0 ? Math.min(100, (registered / capacity) * 100) : 100;
  const seatsLeft = event.seatsLeft;
  const gradient = getGradient(event.category);
  const capacityStatus = event.isFull
    ? {
        color: "#f87171",
        label: "Event Full",
        barColor: "linear-gradient(90deg, #ef4444, #dc2626)",
      }
    : getCapacityStatus(seatsLeft, capacity);

  const isOpen = event.registrationTypeKey === "Open";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{ y: -6 }}
      data-ocid={`event.item.${index + 1}`}
      className="group rounded-2xl overflow-hidden flex flex-col relative"
      style={{
        background: "#0d1628",
        border: "1px solid rgba(34,197,94,0.14)",
        boxShadow:
          "0 2px 20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      {/* ── Category banner ─────────────────────── */}
      <div
        className="relative h-[160px] flex flex-col justify-between overflow-hidden"
        style={{
          background: `linear-gradient(140deg, ${gradient.from} 0%, ${gradient.to} 100%)`,
        }}
      >
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          }}
        />
        {/* Radial light */}
        <div
          className="absolute -bottom-6 -right-6 w-40 h-40 rounded-full opacity-30"
          style={{
            background: `radial-gradient(circle, ${gradient.accent} 0%, transparent 70%)`,
            filter: "blur(24px)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Top badges */}
        <div className="relative z-10 flex items-start justify-between gap-2 p-4">
          <span
            className="inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest"
            style={{
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            {event.category}
          </span>
          {isOpen ? (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider"
              style={{
                background: "rgba(34,197,94,0.25)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                border: "1px solid rgba(34,197,94,0.4)",
              }}
            >
              <Globe className="w-3 h-3" /> Open
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider"
              style={{
                background: "rgba(251,146,60,0.25)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                border: "1px solid rgba(251,146,60,0.4)",
              }}
            >
              <Lock className="w-3 h-3" /> Approval
            </span>
          )}
        </div>

        {/* Title overlay at bottom */}
        <div className="relative z-10 px-4 pb-4">
          <h3
            className="font-black text-[18px] leading-snug font-display line-clamp-2"
            style={{
              color: "#ffffff",
              textShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}
          >
            {event.title}
          </h3>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────── */}
      <div className="p-5 flex flex-col flex-1">
        {/* Description */}
        <p
          className="text-sm leading-relaxed line-clamp-2 mb-5"
          style={{ color: "#64748b" }}
        >
          {event.description}
        </p>

        {/* Date + meta */}
        <div
          className="flex items-center gap-2 text-xs mb-5 px-3 py-2.5 rounded-xl"
          style={{
            background: "rgba(34,197,94,0.05)",
            border: "1px solid rgba(34,197,94,0.1)",
          }}
        >
          <Calendar
            className="w-3.5 h-3.5 shrink-0"
            style={{ color: "#22c55e" }}
          />
          <span className="font-medium truncate" style={{ color: "#94a3b8" }}>
            {event.date}
          </span>
          <span
            className="ml-auto shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full"
            style={{
              color: isOpen ? "#4ade80" : "#fb923c",
              background: isOpen
                ? "rgba(34,197,94,0.12)"
                : "rgba(251,146,60,0.12)",
            }}
          >
            {isOpen ? "Open" : "Apply"}
          </span>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-5"
          style={{ background: "rgba(255,255,255,0.05)" }}
        />

        {/* Capacity */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <div
              className="flex items-center gap-1.5"
              style={{ color: "#64748b" }}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="text-xs">
                <span className="font-bold" style={{ color: "#94a3b8" }}>
                  {registered}
                </span>
                <span style={{ color: "#334155" }}> / {capacity}</span>
              </span>
            </div>
            <span
              className="text-[11px] font-bold px-2.5 py-1 rounded-full"
              style={{
                color: capacityStatus.color,
                background: `${capacityStatus.color}1a`,
                border: `1px solid ${capacityStatus.color}30`,
              }}
            >
              {capacityStatus.label}
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="w-full rounded-full h-2 overflow-hidden"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPercent}%` }}
              transition={{
                duration: 1,
                delay: index * 0.07 + 0.35,
                ease: "easeOut",
              }}
              className="h-full rounded-full"
              style={{ background: capacityStatus.barColor }}
              aria-label={`${registered} of ${capacity} seats filled`}
            />
          </div>
        </div>

        {/* CTA */}
        {showRegisterButton && (
          <div className="mt-auto pt-1">
            {event.isFull ? (
              <button
                type="button"
                disabled
                data-ocid={`event.register_button.${index + 1}`}
                className="w-full flex items-center justify-center py-3.5 px-5 rounded-xl text-sm font-bold cursor-not-allowed"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  color: "#475569",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                Event Full
              </button>
            ) : (
              <Link
                to="/events/$eventId/register"
                params={{ eventId: event.id.toString() }}
                className="block"
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ boxShadow: "0 8px 28px rgba(34,197,94,0.45)" }}
                  data-ocid={`event.register_button.${index + 1}`}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl text-sm font-black transition-all duration-200"
                  style={{
                    background:
                      "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                    color: "#052e16",
                    boxShadow: "0 4px 20px rgba(34,197,94,0.3)",
                  }}
                >
                  Register Now
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Hover border glow effect */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `inset 0 0 0 1px ${gradient.glow}` }}
      />
    </motion.article>
  );
}
