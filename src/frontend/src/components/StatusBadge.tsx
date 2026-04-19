import { RegistrationStatus } from "../backend";
import type { RegistrationStatusKey } from "../types";

interface StatusBadgeProps {
  status: RegistrationStatus | RegistrationStatusKey;
  className?: string;
}

const statusConfig: Record<
  RegistrationStatusKey,
  {
    label: string;
    dot: string;
    text: string;
    bg: string;
    border: string;
  }
> = {
  Approved: {
    label: "Approved",
    dot: "#4ade80",
    text: "#86efac",
    bg: "rgba(34,197,94,0.1)",
    border: "rgba(34,197,94,0.3)",
  },
  Pending: {
    label: "Pending",
    dot: "#fbbf24",
    text: "#fde68a",
    bg: "rgba(251,191,36,0.1)",
    border: "rgba(251,191,36,0.3)",
  },
  Rejected: {
    label: "Rejected",
    dot: "#f87171",
    text: "#fca5a5",
    bg: "rgba(248,113,113,0.1)",
    border: "rgba(248,113,113,0.3)",
  },
};

function toKey(
  status: RegistrationStatus | RegistrationStatusKey,
): RegistrationStatusKey {
  if (status === RegistrationStatus.Approved) return "Approved";
  if (status === RegistrationStatus.Rejected) return "Rejected";
  if (status === RegistrationStatus.Pending) return "Pending";
  return status as RegistrationStatusKey;
}

export default function StatusBadge({
  status,
  className = "",
}: StatusBadgeProps) {
  const key = toKey(status);
  const config = statusConfig[key];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${className}`}
      style={{
        color: config.text,
        background: config.bg,
        border: `1px solid ${config.border}`,
      }}
    >
      {/* Animated dot for approved/pending */}
      <span
        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${key === "Pending" ? "animate-pulse" : ""}`}
        style={{ background: config.dot }}
      />
      {config.label}
    </span>
  );
}
