"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const STATUSES = ["", "Alive", "Dead", "unknown"] as const;
const STATUS_LABELS: Record<string, string> = {
  "": "All",
  Alive: "Alive",
  Dead: "Dead",
  unknown: "Unknown",
};

export default function StatusFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const current = searchParams.get("status") ?? "";

  function handleChange(status: string) {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (status) {
        params.set("status", status);
      } else {
        params.delete("status");
      }
      params.delete("page");
      router.push(`?${params.toString()}`);
    });
  }

  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter by status">
      {STATUSES.map((status) => (
        <button
          key={status || "all"}
          onClick={() => handleChange(status)}
          disabled={isPending}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border
            ${
              current === status
                ? "bg-portal text-space border-portal neon-glow"
                : "bg-transparent text-foreground/70 border-portal-dark hover:border-portal hover:text-portal"
            }`}
        >
          {STATUS_LABELS[status]}
        </button>
      ))}
    </div>
  );
}
