import { CalendarSearch, Search, Sparkles, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import EventCard from "../components/EventCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { RegistrationType, useEvents } from "../hooks/useEvents";

type FilterType = "all" | "Open" | "ApprovalBased";

const PAGE_SIZE = 6;

const FILTERS: { value: FilterType; label: string; icon: React.ReactNode }[] = [
  {
    value: "all",
    label: "All Events",
    icon: <Sparkles className="w-3.5 h-3.5" />,
  },
  {
    value: "Open",
    label: "Open Registration",
    icon: <Zap className="w-3.5 h-3.5" />,
  },
  {
    value: "ApprovalBased",
    label: "Approval Based",
    icon: <CalendarSearch className="w-3.5 h-3.5" />,
  },
];

function StatPill({ value, label }: { value: string | number; label: string }) {
  return (
    <div
      className="flex flex-col items-center px-6 py-3 rounded-2xl"
      style={{
        background: "rgba(34,197,94,0.07)",
        border: "1px solid rgba(34,197,94,0.15)",
      }}
    >
      <span
        className="text-2xl font-extrabold font-display"
        style={{ color: "#4ade80" }}
      >
        {value}
      </span>
      <span
        className="text-xs font-medium mt-0.5 uppercase tracking-wider"
        style={{ color: "#64748b" }}
      >
        {label}
      </span>
    </div>
  );
}

export default function Events() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const regFilter =
    filter === "all"
      ? undefined
      : filter === "Open"
        ? RegistrationType.Open
        : RegistrationType.ApprovalBased;

  const { data: events = [], isLoading } = useEvents(regFilter);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return events;
    return events.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q),
    );
  }, [events, search]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const clearSearch = () => {
    setSearch("");
    setVisibleCount(PAGE_SIZE);
  };

  const handleFilter = (val: FilterType) => {
    setFilter(val);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="min-h-screen" style={{ background: "#080f1e" }}>
      {/* ── Hero ─────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #050c1a 0%, #080f1e 100%)",
          borderBottom: "1px solid rgba(34,197,94,0.08)",
        }}
      >
        {/* Decorative orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, #22c55e 0%, transparent 70%)",
              filter: "blur(80px)",
            }}
          />
          <div
            className="absolute top-0 right-1/4 w-[380px] h-[380px] rounded-full opacity-12"
            style={{
              background:
                "radial-gradient(circle, #4ade80 0%, transparent 70%)",
              filter: "blur(100px)",
            }}
          />
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(74,222,128,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.5) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
            data-ocid="events.page"
          >
            {/* Tag line */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
              style={{
                background: "rgba(34,197,94,0.1)",
                color: "#4ade80",
                border: "1px solid rgba(34,197,94,0.25)",
                boxShadow: "0 0 20px rgba(34,197,94,0.1)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              Live Events Platform
            </motion.div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-7xl font-extrabold font-display leading-[1.05] mb-5">
              <span className="block" style={{ color: "#f1f5f9" }}>
                Discover
              </span>
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #22c55e 0%, #4ade80 50%, #86efac 100%)",
                }}
              >
                Incredible Events
              </span>
            </h1>

            <p
              className="text-base sm:text-lg max-w-lg mx-auto mb-10 leading-relaxed"
              style={{ color: "#64748b" }}
            >
              Hackathons, workshops, conferences & more. Join the community
              that's shaping tomorrow.
            </p>

            {/* Stats row */}
            {!isLoading && events.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                className="flex items-center justify-center gap-4 flex-wrap mb-10"
              >
                <StatPill value={events.length} label="Total Events" />
                <StatPill
                  value={events.filter((e) => !e.isFull).length}
                  label="Open Spots"
                />
                <StatPill
                  value={[...new Set(events.map((e) => e.category))].length}
                  label="Categories"
                />
              </motion.div>
            )}

            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="relative max-w-2xl mx-auto"
            >
              <div
                className="relative flex items-center rounded-2xl overflow-hidden"
                style={{
                  background: "rgba(17,24,39,0.9)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  boxShadow:
                    "0 0 0 1px rgba(34,197,94,0.06), 0 8px 32px rgba(0,0,0,0.4)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Search
                  className="absolute left-5 w-5 h-5 pointer-events-none shrink-0"
                  style={{ color: "#22c55e" }}
                />
                <input
                  type="text"
                  placeholder="Search by event name, category, or keyword..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  data-ocid="events.search_input"
                  className="w-full pl-14 pr-14 py-4.5 text-base bg-transparent focus:outline-none placeholder-[#334155] leading-tight"
                  style={{
                    color: "#e2e8f0",
                    paddingTop: "18px",
                    paddingBottom: "18px",
                  }}
                  onFocus={(e) => {
                    const parent = e.currentTarget.closest(
                      "div",
                    ) as HTMLElement;
                    if (parent)
                      parent.style.borderColor = "rgba(34,197,94,0.5)";
                    if (parent)
                      parent.style.boxShadow =
                        "0 0 0 3px rgba(34,197,94,0.12), 0 8px 32px rgba(0,0,0,0.5)";
                  }}
                  onBlur={(e) => {
                    const parent = e.currentTarget.closest(
                      "div",
                    ) as HTMLElement;
                    if (parent)
                      parent.style.borderColor = "rgba(34,197,94,0.2)";
                    if (parent)
                      parent.style.boxShadow =
                        "0 0 0 1px rgba(34,197,94,0.06), 0 8px 32px rgba(0,0,0,0.4)";
                  }}
                />
                <AnimatePresence>
                  {search && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.15 }}
                      type="button"
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="absolute right-5 p-1 rounded-full transition-colors"
                      style={{ color: "#475569" }}
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Filters + Grid ─────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map((opt) => {
              const active = filter === opt.value;
              return (
                <motion.button
                  key={opt.value}
                  type="button"
                  onClick={() => handleFilter(opt.value)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  data-ocid={`events.filter.${opt.value.toLowerCase()}_tab`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                  style={
                    active
                      ? {
                          background:
                            "linear-gradient(135deg, #22c55e, #16a34a)",
                          color: "#052e16",
                          boxShadow:
                            "0 4px 16px rgba(34,197,94,0.35), 0 0 0 1px rgba(34,197,94,0.3)",
                        }
                      : {
                          background: "rgba(255,255,255,0.04)",
                          color: "#64748b",
                          border: "1px solid rgba(255,255,255,0.07)",
                        }
                  }
                >
                  {opt.icon}
                  {opt.label}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {!isLoading && (
              <motion.div
                key={`count-${filtered.length}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm shrink-0 flex items-center gap-1.5"
                style={{ color: "#475569" }}
              >
                Showing
                <span
                  className="font-bold text-base"
                  style={{ color: "#22c55e" }}
                >
                  {Math.min(visibleCount, filtered.length)}
                </span>
                of
                <span className="font-semibold" style={{ color: "#94a3b8" }}>
                  {filtered.length}
                </span>
                event{filtered.length !== 1 ? "s" : ""}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── Content area ── */}
        {isLoading ? (
          <div
            className="flex flex-col items-center justify-center py-32 gap-5"
            data-ocid="events.loading_state"
          >
            <LoadingSpinner size="lg" />
            <p className="text-sm animate-pulse" style={{ color: "#475569" }}>
              Loading events…
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div data-ocid="events.empty_state">
            <EmptyState
              icon={CalendarSearch}
              title={search ? "No matching events" : "No events yet"}
              description={
                search
                  ? `No events match "${search}". Try a different keyword.`
                  : "No events available for this filter. Check back soon!"
              }
            />
          </div>
        ) : (
          <>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="events.list"
            >
              <AnimatePresence>
                {visible.map((event, i) => (
                  <EventCard
                    key={event.id.toString()}
                    event={event}
                    index={i}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Load More */}
            {hasMore && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center mt-14"
              >
                <motion.button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  data-ocid="events.load_more_button"
                  className="flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-sm transition-all duration-200"
                  style={{
                    background: "rgba(34,197,94,0.06)",
                    color: "#4ade80",
                    border: "1.5px solid rgba(34,197,94,0.3)",
                    boxShadow: "0 0 24px rgba(34,197,94,0.08)",
                  }}
                >
                  <Sparkles className="w-4 h-4" />
                  Load {Math.min(PAGE_SIZE, filtered.length - visibleCount)}{" "}
                  More Events
                </motion.button>
              </motion.div>
            )}

            {!hasMore && filtered.length > PAGE_SIZE && (
              <div className="flex justify-center mt-12">
                <p className="text-sm" style={{ color: "#1e293b" }}>
                  ✦ You've seen all {filtered.length} events ✦
                </p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
