"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useTransition } from "react";

interface SearchBarProps {
  placeholder?: string;
  /** If true, navigates to /characters on submit. If false, updates current URL. */
  navigateOnSubmit?: boolean;
}

export default function SearchBar({
  placeholder = "Search characters...",
  navigateOnSubmit = false,
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();

  const currentQuery = searchParams.get("name") ?? "";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = inputRef.current?.value.trim() ?? "";

    startTransition(() => {
      if (navigateOnSubmit) {
        const params = new URLSearchParams();
        if (name) params.set("name", name);
        router.push(`/characters${name ? `?${params.toString()}` : ""}`);
      } else {
        const params = new URLSearchParams(searchParams.toString());
        if (name) {
          params.set("name", name);
        } else {
          params.delete("name");
        }
        params.delete("page"); // reset to page 1 on new search
        router.push(`?${params.toString()}`);
      }
    });
  }

  function handleClear() {
    if (inputRef.current) inputRef.current.value = "";
    startTransition(() => {
      if (navigateOnSubmit) {
        router.push("/characters");
      } else {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("name");
        params.delete("page");
        router.push(`?${params.toString()}`);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-xl">
      <div className="relative flex-1">
        <input
          ref={inputRef}
          type="search"
          defaultValue={currentQuery}
          placeholder={placeholder}
          className="w-full bg-space-light border border-portal-dark rounded-lg px-4 py-2.5
                     text-foreground placeholder-foreground/40
                     focus:outline-none focus:border-portal focus:neon-glow
                     transition-all pr-10"
        />
        {currentQuery && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-portal transition-colors"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="px-5 py-2.5 bg-portal text-space font-semibold rounded-lg
                   hover:bg-portal-dark transition-colors disabled:opacity-50
                   focus:outline-none focus:ring-2 focus:ring-portal"
      >
        {isPending ? "..." : "Search"}
      </button>
    </form>
  );
}
