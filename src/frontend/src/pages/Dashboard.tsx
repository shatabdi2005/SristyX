import {
  Activity,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock3,
  RefreshCw,
  Shield,
  TrendingUp,
  Users2,
  XCircle,
} from "lucide-react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import StatusBadge from "../components/StatusBadge";
import { useInitSeedData } from "../hooks/useEvents";
import {
  RegistrationStatus,
  useRegistrations,
  useStats,
  useUpdateRegistrationStatus,
} from "../hooks/useRegistrations";
import { getRegistrationStatusKey } from "../types";
import type { RegistrationStatusKey } from "../types";

// ─── Count-up animated number ───────────────────────────────────────────────
function CountUp({ target }: { target: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(0);
  const prevTarget = useRef(0);

  useEffect(() => {
    const controls = animate(prevTarget.current, target, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => {
        count.set(v);
        setDisplay(Math.round(v));
      },
    });
    prevTarget.current = target;
    return controls.stop;
  }, [target, count]);

  void rounded;
  return <span>{display}</span>;
}

type FilterTab = "All" | RegistrationStatusKey;

const FILTER_TABS: { label: string; value: FilterTab; color: string }[] = [
  { label: "All", value: "All", color: "#a78bfa" },
  { label: "Pending", value: "Pending", color: "#fbbf24" },
  { label: "Approved", value: "Approved", color: "#22c55e" },
  { label: "Rejected", value: "Rejected", color: "#f87171" },
];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; fill: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "rgba(11,17,33,0.97)",
        border: "1px solid rgba(34,197,94,0.25)",
        borderRadius: "12px",
        padding: "10px 16px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
      }}
    >
      <p
        style={{
          color: "#6b7280",
          fontSize: "11px",
          fontWeight: 600,
          marginBottom: 2,
        }}
      >
        {label}
      </p>
      <p style={{ color: "#e5e7eb", fontSize: "20px", fontWeight: 700 }}>
        {payload[0].value}
      </p>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  glow: string;
  border: string;
  trend?: string;
  index: number;
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
  glow,
  border,
  trend,
  index,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: index * 0.1,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(14,22,42,0.98) 0%, rgba(10,16,32,0.99) 100%)",
        border: `1px solid ${border}`,
        boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 40px ${glow}, inset 0 1px 0 rgba(255,255,255,0.04)`,
      }}
      data-ocid={`dashboard.stat_card.${index + 1}`}
    >
      {/* Corner glow */}
      <div
        className="absolute -top-6 -right-6 w-28 h-28 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
        }}
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
        }}
      />

      <div className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{
              background: `${color}15`,
              border: `1px solid ${color}30`,
              boxShadow: `0 4px 16px ${color}20`,
            }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          {trend && (
            <div
              className="flex items-center gap-1 text-xs font-semibold"
              style={{ color: "#22c55e" }}
            >
              <TrendingUp className="w-3 h-3" />
              {trend}
            </div>
          )}
        </div>

        <div
          className="text-4xl font-bold tracking-tight mb-1"
          style={{ color, fontFamily: "var(--font-display)" }}
        >
          <CountUp target={value} />
        </div>
        <div className="text-sm font-medium" style={{ color: "#6b7280" }}>
          {label}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: allRegistrations, isLoading: regsLoading } = useRegistrations();
  const { mutate: updateStatus, isPending: updating } =
    useUpdateRegistrationStatus();
  const { mutate: seedData, isPending: seeding } = useInitSeedData();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");

  const statCards: StatCardProps[] = useMemo(
    () => [
      {
        label: "Total Registrations",
        value: stats ? Number(stats.totalRegistrations) : 0,
        icon: Users2,
        color: "#60a5fa",
        glow: "rgba(96,165,250,0.08)",
        border: "rgba(96,165,250,0.2)",
        trend: "+12%",
        index: 0,
      },
      {
        label: "Approved",
        value: stats ? Number(stats.approvedCount) : 0,
        icon: CheckCircle2,
        color: "#22c55e",
        glow: "rgba(34,197,94,0.08)",
        border: "rgba(34,197,94,0.22)",
        trend: "+8%",
        index: 1,
      },
      {
        label: "Pending Review",
        value: stats ? Number(stats.pendingCount) : 0,
        icon: Clock3,
        color: "#fbbf24",
        glow: "rgba(251,191,36,0.08)",
        border: "rgba(251,191,36,0.2)",
        index: 2,
      },
      {
        label: "Rejected",
        value: stats ? Number(stats.rejectedCount) : 0,
        icon: XCircle,
        color: "#f87171",
        glow: "rgba(248,113,113,0.08)",
        border: "rgba(248,113,113,0.18)",
        index: 3,
      },
    ],
    [stats],
  );

  const chartData = useMemo(
    () => [
      {
        status: "Approved",
        count: stats ? Number(stats.approvedCount) : 0,
        fill: "#22c55e",
      },
      {
        status: "Pending",
        count: stats ? Number(stats.pendingCount) : 0,
        fill: "#fbbf24",
      },
      {
        status: "Rejected",
        count: stats ? Number(stats.rejectedCount) : 0,
        fill: "#f87171",
      },
      {
        status: "Total Events",
        count: stats ? Number(stats.totalEvents) : 0,
        fill: "#818cf8",
      },
    ],
    [stats],
  );

  const registrations = useMemo(() => {
    if (!allRegistrations) return [];
    if (activeFilter === "All") return allRegistrations;
    return allRegistrations.filter(
      (r) => getRegistrationStatusKey(r.status) === activeFilter,
    );
  }, [allRegistrations, activeFilter]);

  const tabCounts = useMemo(() => {
    const all = allRegistrations ?? [];
    return {
      All: all.length,
      Approved: all.filter(
        (r) => getRegistrationStatusKey(r.status) === "Approved",
      ).length,
      Pending: all.filter(
        (r) => getRegistrationStatusKey(r.status) === "Pending",
      ).length,
      Rejected: all.filter(
        (r) => getRegistrationStatusKey(r.status) === "Rejected",
      ).length,
    };
  }, [allRegistrations]);

  return (
    <div className="min-h-screen" style={{ background: "#080d1a" }}>
      {/* ── Hero header ── */}
      <div
        className="relative border-b overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,18,36,0.98) 0%, rgba(8,13,26,0.95) 100%)",
          borderColor: "rgba(34,197,94,0.12)",
        }}
      >
        {/* Dot grid pattern */}
        <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
        {/* Green radial glow */}
        <div
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: "rgba(34,197,94,0.12)",
                    border: "1px solid rgba(34,197,94,0.3)",
                    boxShadow: "0 0 20px rgba(34,197,94,0.2)",
                  }}
                >
                  <Shield
                    className="w-4.5 h-4.5"
                    style={{ color: "#22c55e", width: 18, height: 18 }}
                  />
                </div>
                <span
                  className="text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full"
                  style={{
                    color: "#4ade80",
                    background: "rgba(34,197,94,0.08)",
                    border: "1px solid rgba(34,197,94,0.2)",
                  }}
                >
                  Organizer Portal
                </span>
              </div>
              <h1
                className="text-3xl sm:text-4xl font-bold mb-1"
                style={{ color: "#f1f5f9", fontFamily: "var(--font-display)" }}
              >
                Organizer <span className="gradient-text">Dashboard</span>
              </h1>
              {/* Green accent underline */}
              <div
                className="w-16 h-[3px] rounded-full mb-2"
                style={{
                  background: "linear-gradient(90deg, #22c55e, #4ade80)",
                }}
              />
              <p style={{ color: "#6b7280", fontSize: "14px" }}>
                Real-time analytics &amp; registration management
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold"
                style={{
                  background: "rgba(34,197,94,0.06)",
                  border: "1px solid rgba(34,197,94,0.15)",
                  color: "#4ade80",
                }}
              >
                <Activity className="w-3.5 h-3.5" />
                Live
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => seedData()}
                disabled={seeding}
                data-ocid="dashboard.seed_data_button"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-smooth disabled:opacity-60"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#9ca3af",
                }}
              >
                <RefreshCw
                  className={`w-4 h-4 ${seeding ? "animate-spin" : ""}`}
                />
                {seeding ? "Seeding..." : "Seed Data"}
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        {/* ── Stats section ── */}
        <section data-ocid="dashboard.stats_section">
          {statsLoading ? (
            <div
              className="flex justify-center py-12"
              data-ocid="dashboard.stats.loading_state"
            >
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <>
              {/* 4-card grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {statCards.map((card) => (
                  <StatCard key={card.label} {...card} />
                ))}
              </div>

              {/* Chart + summary row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Bar chart — 2/3 width */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="lg:col-span-2 rounded-2xl p-6"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(14,22,42,0.98) 0%, rgba(10,16,32,0.99) 100%)",
                    border: "1px solid rgba(34,197,94,0.15)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  }}
                  data-ocid="dashboard.chart_card"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <BarChart3
                          className="w-4 h-4"
                          style={{ color: "#22c55e" }}
                        />
                        <span
                          className="text-xs font-bold uppercase tracking-widest"
                          style={{ color: "#22c55e" }}
                        >
                          Registration Analytics
                        </span>
                      </div>
                      <p style={{ color: "#9ca3af", fontSize: "13px" }}>
                        Overview by status
                      </p>
                    </div>
                    <div
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                      style={{
                        background: "rgba(34,197,94,0.08)",
                        border: "1px solid rgba(34,197,94,0.2)",
                        color: "#4ade80",
                      }}
                    >
                      This Month
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <BarChart
                      data={chartData}
                      barSize={36}
                      margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        vertical={false}
                        stroke="rgba(255,255,255,0.04)"
                      />
                      <XAxis
                        dataKey="status"
                        tick={{
                          fill: "#6b7280",
                          fontSize: 11,
                          fontWeight: 500,
                        }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#6b7280", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                      />
                      <Tooltip
                        content={<CustomTooltip />}
                        cursor={{ fill: "rgba(255,255,255,0.03)" }}
                      />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                        {chartData.map((entry) => (
                          <Cell key={entry.status} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Summary panel — 1/3 width */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="rounded-2xl p-6 flex flex-col justify-between"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(14,22,42,0.98) 0%, rgba(10,16,32,0.99) 100%)",
                    border: "1px solid rgba(34,197,94,0.15)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                  }}
                  data-ocid="dashboard.summary_card"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp
                        className="w-4 h-4"
                        style={{ color: "#22c55e" }}
                      />
                      <span
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: "#22c55e" }}
                      >
                        Summary
                      </span>
                    </div>
                    <p style={{ color: "#9ca3af", fontSize: "13px" }}>
                      Platform at a glance
                    </p>
                  </div>

                  <div className="space-y-3 my-5">
                    {[
                      {
                        label: "Total Events",
                        value: stats ? Number(stats.totalEvents) : 0,
                        color: "#818cf8",
                      },
                      {
                        label: "Approval Rate",
                        value:
                          stats && Number(stats.totalRegistrations) > 0
                            ? Math.round(
                                (Number(stats.approvedCount) /
                                  Number(stats.totalRegistrations)) *
                                  100,
                              )
                            : 0,
                        suffix: "%",
                        color: "#22c55e",
                      },
                      {
                        label: "Pending Rate",
                        value:
                          stats && Number(stats.totalRegistrations) > 0
                            ? Math.round(
                                (Number(stats.pendingCount) /
                                  Number(stats.totalRegistrations)) *
                                  100,
                              )
                            : 0,
                        suffix: "%",
                        color: "#fbbf24",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between"
                      >
                        <span style={{ color: "#6b7280", fontSize: "13px" }}>
                          {item.label}
                        </span>
                        <span
                          className="font-bold text-sm"
                          style={{ color: item.color }}
                        >
                          <CountUp target={item.value} />
                          {item.suffix ?? ""}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Progress bar for approval */}
                  <div>
                    <div
                      className="flex justify-between text-xs mb-1.5"
                      style={{ color: "#6b7280" }}
                    >
                      <span>Approval Progress</span>
                      <span style={{ color: "#4ade80" }}>
                        {stats && Number(stats.totalRegistrations) > 0
                          ? Math.round(
                              (Number(stats.approvedCount) /
                                Number(stats.totalRegistrations)) *
                                100,
                            )
                          : 0}
                        %
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, #22c55e, #4ade80)",
                        }}
                        initial={{ width: "0%" }}
                        animate={{
                          width:
                            stats && Number(stats.totalRegistrations) > 0
                              ? `${Math.round((Number(stats.approvedCount) / Number(stats.totalRegistrations)) * 100)}%`
                              : "0%",
                        }}
                        transition={{
                          delay: 0.8,
                          duration: 1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </section>

        {/* ── Registrations table ── */}
        <section>
          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2
                className="text-xl font-bold"
                style={{ color: "#f1f5f9", fontFamily: "var(--font-display)" }}
              >
                Registrations
              </h2>
              <p style={{ color: "#6b7280", fontSize: "13px" }}>
                Review and manage event applications
              </p>
            </div>

            {/* Filter tabs */}
            <div
              className="flex items-center gap-1 p-1 rounded-xl"
              style={{
                background: "rgba(10,16,32,0.9)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-ocid="dashboard.filter_tabs"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    data-ocid={`dashboard.filter.${tab.value.toLowerCase()}_tab`}
                    className="relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-smooth flex items-center gap-1.5"
                    style={{
                      background: isActive ? `${tab.color}18` : "transparent",
                      border: isActive
                        ? `1px solid ${tab.color}30`
                        : "1px solid transparent",
                      color: isActive ? tab.color : "#6b7280",
                    }}
                  >
                    {tab.label}
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-bold tabular-nums"
                      style={{
                        background: isActive
                          ? `${tab.color}20`
                          : "rgba(255,255,255,0.05)",
                        color: isActive ? tab.color : "#4b5563",
                      }}
                    >
                      {tabCounts[tab.value]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {regsLoading ? (
            <div
              className="flex justify-center py-16"
              data-ocid="dashboard.registrations.loading_state"
            >
              <LoadingSpinner size="lg" />
            </div>
          ) : registrations.length === 0 ? (
            <div data-ocid="dashboard.registrations.empty_state">
              <EmptyState
                icon={Users2}
                title={
                  activeFilter === "All"
                    ? "No registrations yet"
                    : `No ${activeFilter.toLowerCase()} registrations`
                }
                description={
                  activeFilter === "All"
                    ? "Once participants register for events, they'll appear here. Use 'Seed Data' to populate the platform."
                    : `No registrations with ${activeFilter.toLowerCase()} status yet.`
                }
              />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(13,20,38,0.99) 0%, rgba(10,16,32,0.99) 100%)",
                border: "1px solid rgba(34,197,94,0.14)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.45)",
              }}
            >
              {/* Table header bar */}
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: "#22c55e",
                      boxShadow: "0 0 8px rgba(34,197,94,0.6)",
                    }}
                  />
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#9ca3af" }}
                  >
                    {registrations.length}{" "}
                    {activeFilter === "All"
                      ? "total"
                      : activeFilter.toLowerCase()}{" "}
                    entries
                  </span>
                </div>
                {activeFilter !== "All" && (
                  <button
                    type="button"
                    onClick={() => setActiveFilter("All")}
                    data-ocid="dashboard.clear_filter_button"
                    className="flex items-center gap-1 text-xs font-semibold transition-smooth"
                    style={{ color: "#22c55e" }}
                  >
                    View all
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table
                  className="w-full text-sm"
                  data-ocid="dashboard.registrations_table"
                >
                  <thead>
                    <tr
                      style={{
                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      {[
                        "Participant",
                        "Email",
                        "Event ID",
                        "Status",
                        "Actions",
                      ].map((col, i) => (
                        <th
                          key={col}
                          className={`px-5 py-3.5 text-left text-[10px] font-bold uppercase tracking-[0.12em] ${
                            i === 1
                              ? "hidden md:table-cell"
                              : i === 2
                                ? "hidden lg:table-cell"
                                : ""
                          } ${i === 4 ? "text-right" : ""}`}
                          style={{ color: "#4b5563" }}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((reg, i) => {
                      const statusKey = getRegistrationStatusKey(reg.status);
                      return (
                        <motion.tr
                          key={reg.id.toString()}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04, duration: 0.3 }}
                          className="group transition-colors"
                          style={{
                            borderBottom: "1px solid rgba(255,255,255,0.03)",
                          }}
                          onMouseEnter={(e) => {
                            (
                              e.currentTarget as HTMLTableRowElement
                            ).style.background = "rgba(34,197,94,0.025)";
                          }}
                          onMouseLeave={(e) => {
                            (
                              e.currentTarget as HTMLTableRowElement
                            ).style.background = "transparent";
                          }}
                          data-ocid={`dashboard.registration.item.${i + 1}`}
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              {/* Avatar circle */}
                              <div
                                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                                style={{
                                  background: `hsl(${(reg.name.charCodeAt(0) * 17) % 360}, 40%, 20%)`,
                                  border: `1px solid hsl(${(reg.name.charCodeAt(0) * 17) % 360}, 50%, 30%)`,
                                  color: `hsl(${(reg.name.charCodeAt(0) * 17) % 360}, 70%, 70%)`,
                                }}
                              >
                                {reg.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <div
                                  className="font-semibold truncate max-w-[140px]"
                                  style={{ color: "#e5e7eb" }}
                                >
                                  {reg.name}
                                </div>
                                {reg.skills && (
                                  <div
                                    className="text-[11px] truncate max-w-[140px]"
                                    style={{ color: "#4b5563" }}
                                  >
                                    {reg.skills}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 hidden md:table-cell">
                            <span
                              className="truncate block max-w-[200px] text-xs"
                              style={{ color: "#6b7280" }}
                            >
                              {reg.email}
                            </span>
                          </td>
                          <td className="px-5 py-4 hidden lg:table-cell">
                            <span
                              className="text-xs font-mono px-2 py-1 rounded-md"
                              style={{
                                background: "rgba(129,140,248,0.08)",
                                border: "1px solid rgba(129,140,248,0.18)",
                                color: "#818cf8",
                              }}
                            >
                              #{reg.eventId.toString()}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <StatusBadge status={statusKey} />
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-end gap-2">
                              {statusKey !== "Approved" && (
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.95 }}
                                  whileHover={{ scale: 1.03 }}
                                  disabled={updating}
                                  onClick={() =>
                                    updateStatus({
                                      id: reg.id,
                                      status: RegistrationStatus.Approved,
                                    })
                                  }
                                  data-ocid={`dashboard.approve_button.${i + 1}`}
                                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                                  style={{
                                    background: "rgba(34,197,94,0.1)",
                                    border: "1px solid rgba(34,197,94,0.28)",
                                    color: "#4ade80",
                                    boxShadow: "0 2px 8px rgba(34,197,94,0.1)",
                                  }}
                                >
                                  Approve
                                </motion.button>
                              )}
                              {statusKey !== "Rejected" && (
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.95 }}
                                  whileHover={{ scale: 1.03 }}
                                  disabled={updating}
                                  onClick={() =>
                                    updateStatus({
                                      id: reg.id,
                                      status: RegistrationStatus.Rejected,
                                    })
                                  }
                                  data-ocid={`dashboard.reject_button.${i + 1}`}
                                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                                  style={{
                                    background: "rgba(248,113,113,0.1)",
                                    border: "1px solid rgba(248,113,113,0.25)",
                                    color: "#f87171",
                                  }}
                                >
                                  Reject
                                </motion.button>
                              )}
                              {statusKey === "Approved" && (
                                <span
                                  className="text-xs italic"
                                  style={{ color: "#374151" }}
                                >
                                  —
                                </span>
                              )}
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div
                className="px-5 py-3.5 flex items-center justify-between"
                style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
              >
                <span className="text-xs" style={{ color: "#4b5563" }}>
                  Showing{" "}
                  <span style={{ color: "#9ca3af", fontWeight: 600 }}>
                    {registrations.length}
                  </span>{" "}
                  of{" "}
                  <span style={{ color: "#9ca3af", fontWeight: 600 }}>
                    {allRegistrations?.length ?? 0}
                  </span>{" "}
                  registrations
                </span>
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: "#4b5563" }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: "#22c55e",
                      boxShadow: "0 0 6px rgba(34,197,94,0.5)",
                    }}
                  />
                  Real-time
                </div>
              </div>
            </motion.div>
          )}
        </section>
      </div>
    </div>
  );
}
