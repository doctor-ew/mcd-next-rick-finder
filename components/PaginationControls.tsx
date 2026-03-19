"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
}

export default function PaginationControls({
  currentPage,
  totalPages,
}: PaginationControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  if (totalPages <= 1) return null;

  function goToPage(page: number) {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(page));
      router.push(`?${params.toString()}`);
    });
  }

  // Compute visible page numbers with ellipsis
  function getPageNumbers(): (number | "...")[] {
    const delta = 2;
    const range: number[] = [];

    for (
      let i = Math.max(1, currentPage - delta);
      i <= Math.min(totalPages, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    const pages: (number | "...")[] = [];
    if (range[0] > 1) {
      pages.push(1);
      if (range[0] > 2) pages.push("...");
    }
    pages.push(...range);
    if (range[range.length - 1] < totalPages) {
      if (range[range.length - 1] < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  }

  const pages = getPageNumbers();

  return (
    <nav
      className="flex items-center justify-center gap-1 flex-wrap"
      aria-label="Pagination"
    >
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage <= 1 || isPending}
        className="px-3 py-2 rounded-lg border border-portal-dark text-sm font-medium
                   hover:border-portal hover:text-portal transition-colors
                   disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {pages.map((page, i) =>
        page === "..." ? (
          <span key={`ellipsis-${i}`} className="px-2 text-foreground/40">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => goToPage(page)}
            disabled={page === currentPage || isPending}
            className={`w-9 h-9 rounded-lg text-sm font-medium transition-all border
              ${
                page === currentPage
                  ? "bg-portal text-space border-portal neon-glow font-bold"
                  : "border-portal-dark hover:border-portal hover:text-portal"
              }`}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage >= totalPages || isPending}
        className="px-3 py-2 rounded-lg border border-portal-dark text-sm font-medium
                   hover:border-portal hover:text-portal transition-colors
                   disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>
  );
}
