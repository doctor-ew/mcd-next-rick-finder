import { Suspense } from "react";
import type { Metadata } from "next";
import { fetchCharacters } from "@/lib/api";
import CharacterGrid from "@/components/CharacterGrid";
import SearchBar from "@/components/SearchBar";
import StatusFilter from "@/components/StatusFilter";
import PaginationControls from "@/components/PaginationControls";
import { SkeletonGrid } from "@/components/SkeletonCard";

export const metadata: Metadata = {
  title: "Characters",
};

// searchParams is a Promise in Next.js 16+
export default async function CharactersPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; status?: string; page?: string }>;
}) {
  const { name, status, page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10) || 1);

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <h1 className="text-3xl font-bold text-white">Characters</h1>

      {/* Filters — client components need Suspense for useSearchParams */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <Suspense fallback={<SearchBarFallback />}>
          <SearchBar placeholder="Search by name..." />
        </Suspense>
        <Suspense fallback={<FilterFallback />}>
          <StatusFilter />
        </Suspense>
      </div>

      {/* Results */}
      <Suspense
        key={`${name}-${status}-${currentPage}`}
        fallback={<SkeletonGrid count={20} />}
      >
        <CharacterResults name={name} status={status} page={currentPage} />
      </Suspense>
    </div>
  );
}

async function CharacterResults({
  name,
  status,
  page,
}: {
  name?: string;
  status?: string;
  page: number;
}) {
  const data = await fetchCharacters({ name, status, page });

  if (data.results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
        <p className="text-6xl" aria-hidden="true">🌀</p>
        <h2 className="text-xl font-semibold text-white">No characters found</h2>
        <p className="text-foreground/50 max-w-sm">
          {name
            ? `No results for "${name}". Try a different name or remove filters.`
            : "Try adjusting your filters."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className="text-sm text-foreground/40">
        {data.info.count.toLocaleString()} characters found
        {name ? ` for "${name}"` : ""}
      </p>

      <CharacterGrid characters={data.results} />

      <Suspense fallback={null}>
        <PaginationControls
          currentPage={page}
          totalPages={data.info.pages}
        />
      </Suspense>
    </div>
  );
}

function SearchBarFallback() {
  return (
    <div className="flex gap-2 flex-1 max-w-xl">
      <div className="flex-1 h-11 skeleton rounded-lg" />
      <div className="w-20 h-11 skeleton rounded-lg" />
    </div>
  );
}

function FilterFallback() {
  return (
    <div className="flex gap-2">
      {["All", "Alive", "Dead", "Unknown"].map((l) => (
        <div key={l} className="w-16 h-8 skeleton rounded-full" />
      ))}
    </div>
  );
}
