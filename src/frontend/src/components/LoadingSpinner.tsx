interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { outer: "w-5 h-5", inner: "w-3 h-3", border: "border-2" },
  md: { outer: "w-10 h-10", inner: "w-5 h-5", border: "border-2" },
  lg: { outer: "w-16 h-16", inner: "w-8 h-8", border: "border-[3px]" },
};

export default function LoadingSpinner({
  size = "md",
  className = "",
}: LoadingSpinnerProps) {
  const s = sizeMap[size];

  return (
    <div
      data-ocid="loading_state"
      aria-label="Loading"
      className={`relative flex items-center justify-center ${s.outer} ${className}`}
    >
      {/* Outer ring */}
      <div
        className={`absolute inset-0 rounded-full ${s.border} animate-spin`}
        style={{
          borderColor: "rgba(34,197,94,0.15)",
          borderTopColor: "#22c55e",
        }}
      />
      {/* Inner pulsing dot */}
      <div
        className={`${s.inner} rounded-full animate-pulse-green`}
        style={{
          background:
            "radial-gradient(circle, rgba(34,197,94,0.4) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
