import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <motion.div
      data-ocid="empty_state"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`flex flex-col items-center justify-center py-20 px-6 text-center ${className}`}
    >
      {/* Icon container */}
      <div className="relative mb-7">
        <div
          className="absolute inset-0 rounded-3xl blur-xl opacity-40"
          style={{ background: "rgba(34,197,94,0.25)" }}
        />
        <div
          className="relative w-20 h-20 rounded-3xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #0e1628 0%, #0b1220 100%)",
            border: "1px solid rgba(34,197,94,0.25)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          <Icon
            className="w-9 h-9"
            style={{ color: "#22c55e" }}
            strokeWidth={1.5}
          />
        </div>
      </div>

      <h3
        className="text-xl font-bold mb-3 font-display"
        style={{ color: "#f1f5f9" }}
      >
        {title}
      </h3>
      <p
        className="text-sm max-w-sm leading-relaxed mb-7"
        style={{ color: "#64748b" }}
      >
        {description}
      </p>
      {action}
    </motion.div>
  );
}
