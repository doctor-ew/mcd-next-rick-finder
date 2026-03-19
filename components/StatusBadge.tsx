import type { Character } from "@/lib/types";

interface StatusBadgeProps {
  status: Character["status"];
}

const STATUS_CONFIG = {
  Alive: { dot: "bg-green-400", label: "text-green-400", text: "Alive" },
  Dead: { dot: "bg-red-500", label: "text-red-400", text: "Dead" },
  unknown: { dot: "bg-gray-500", label: "text-gray-400", text: "Unknown" },
} as const;

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span className="flex items-center gap-1.5 text-sm font-medium">
      <span
        className={`inline-block w-2 h-2 rounded-full ${config.dot}`}
        aria-hidden="true"
      />
      <span className={config.label}>{config.text}</span>
    </span>
  );
}
