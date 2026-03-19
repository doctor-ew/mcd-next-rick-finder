import Link from "next/link";
import type { Character } from "@/lib/types";
import StatusBadge from "./StatusBadge";
import CharacterImage from "./CharacterImage";

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link
      href={`/characters/${character.id}`}
      className="group block rounded-xl overflow-hidden bg-space-light portal-border card-hover
                 hover:scale-[1.03] hover:neon-glow hover:border-portal
                 focus-visible:outline-2 focus-visible:outline-portal"
    >
      <div className="relative aspect-square overflow-hidden">
        <CharacterImage
          src={character.image}
          alt={character.name}
        />
        {/* Subtle gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-space-light/90 to-transparent" />
      </div>

      <div className="p-3 space-y-1">
        <h3 className="font-semibold text-white truncate text-sm group-hover:text-portal transition-colors">
          {character.name}
        </h3>
        <StatusBadge status={character.status} />
        <p className="text-xs text-foreground/60 truncate">{character.species}</p>
        <p className="text-xs text-foreground/40 truncate">
          {character.location.name}
        </p>
      </div>
    </Link>
  );
}
