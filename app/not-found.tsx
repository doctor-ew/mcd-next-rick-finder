import Link from "next/link";
import { fetchCharacters } from "@/lib/api";
import CharacterGrid from "@/components/CharacterGrid";

export default async function NotFound() {
  // Pick a random page (1–42) so each 404 shows different characters
  const randomPage = Math.ceil(Math.random() * 42);
  const { results } = await fetchCharacters({ page: randomPage });
  const characters = results.slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Error header */}
      <div className="text-center space-y-4">
        <p className="text-7xl" aria-hidden="true">🌀</p>
        <h1 className="text-4xl font-bold text-white">Portal not found</h1>
        <p className="text-foreground/50 max-w-sm mx-auto">
          This dimension doesn&apos;t exist — but these characters do.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-portal text-space font-semibold rounded-xl
                     hover:bg-portal-dark transition-colors neon-glow"
        >
          Return to Base Dimension
        </Link>
      </div>

      {/* Random characters */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">
          Characters from Dimension C-{randomPage}37
        </h2>
        <CharacterGrid characters={characters} />
      </div>
    </div>
  );
}
