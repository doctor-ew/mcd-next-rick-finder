import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fetchCharacterById } from "@/lib/api";
import StatusBadge from "@/components/StatusBadge";
import FavoritesButton from "@/components/FavoritesButton";
import CharacterImage from "@/components/CharacterImage";

// params is a Promise in Next.js 16+
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const character = await fetchCharacterById(Number(id));
    return {
      title: character.name,
      description: `${character.name} is a ${character.status} ${character.species} from ${character.origin.name}.`,
    };
  } catch {
    return { title: "Character Not Found" };
  }
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || isNaN(numericId)) notFound();

  let character;
  try {
    character = await fetchCharacterById(numericId);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link
        href="/characters"
        className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-portal transition-colors mb-8"
      >
        ← Back to Characters
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Portrait */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden portal-border neon-glow">
            <CharacterImage
              src={character.image}
              alt={character.name}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          <FavoritesButton
            characterId={character.id}
            characterName={character.name}
          />
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {character.name}
            </h1>
            <StatusBadge status={character.status} />
          </div>

          <dl className="space-y-3">
            <DetailRow label="Species" value={character.species} />
            {character.type && (
              <DetailRow label="Type" value={character.type} />
            )}
            <DetailRow label="Gender" value={character.gender} />
            <DetailRow label="Origin" value={character.origin.name} />
            <DetailRow
              label="Last Known Location"
              value={character.location.name}
            />
            <DetailRow
              label="Episodes"
              value={`Appeared in ${character.episode.length} episode${character.episode.length !== 1 ? "s" : ""}`}
            />
          </dl>

          {/* Episode list — just show count with numbers */}
          <div>
            <h2 className="text-sm font-semibold text-foreground/50 uppercase tracking-wider mb-3">
              Episode appearances
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {character.episode.map((ep) => {
                const num = ep.split("/").pop();
                return (
                  <span
                    key={ep}
                    className="px-2 py-0.5 text-xs rounded border border-portal-dark/60 text-foreground/60"
                  >
                    Ep {num}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
      <dt className="text-sm font-medium text-foreground/40 sm:w-40 shrink-0">
        {label}
      </dt>
      <dd className="text-sm text-white">{value}</dd>
    </div>
  );
}
