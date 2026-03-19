import { Suspense } from "react";
import Link from "next/link";
import { fetchCharacters } from "@/lib/api";
import CharacterGrid from "@/components/CharacterGrid";
import SearchBar from "@/components/SearchBar";
import { SkeletonGrid } from "@/components/SkeletonCard";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        {/* Ambient portal glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-portal/5 blur-3xl animate-portal-pulse" />
        </div>

        <div className="relative max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-portal/30 text-portal text-xs font-medium mb-2">
            <span aria-hidden="true">🌀</span> Wubba lubba dub dub!
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
            <span className="text-white">Rick</span>{" "}
            <span className="text-portal">Finder</span>
          </h1>

          <p className="text-foreground/60 text-lg max-w-xl mx-auto">
            Explore every character from across the infinite dimensions of the
            Rick and Morty universe.
          </p>

          {/* SearchBar uses useSearchParams — must be wrapped in Suspense */}
          <div className="flex justify-center pt-2">
            <Suspense fallback={<SearchBarFallback />}>
              <SearchBar
                placeholder="Search for Rick, Morty, Beth..."
                navigateOnSubmit
              />
            </Suspense>
          </div>

          <div className="flex items-center justify-center gap-4 pt-4">
            <Link
              href="/characters"
              className="px-6 py-3 bg-portal text-space font-semibold rounded-xl
                         hover:bg-portal-dark transition-colors neon-glow"
            >
              Browse All Characters
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Characters */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Featured Characters</h2>
          <Link
            href="/characters"
            className="text-sm text-portal hover:text-neon transition-colors"
          >
            View all →
          </Link>
        </div>

        <Suspense fallback={<SkeletonGrid count={8} />}>
          <FeaturedCharacters />
        </Suspense>
      </section>
    </div>
  );
}

async function FeaturedCharacters() {
  const { results } = await fetchCharacters({ page: 1 });
  return <CharacterGrid characters={results.slice(0, 8)} />;
}

function SearchBarFallback() {
  return (
    <div className="flex gap-2 w-full max-w-xl">
      <div className="flex-1 h-11 skeleton rounded-lg" />
      <div className="w-20 h-11 skeleton rounded-lg" />
    </div>
  );
}
