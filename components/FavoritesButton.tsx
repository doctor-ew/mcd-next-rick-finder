"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "rick-finder-favorites";

function getFavorites(): number[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function setFavorites(ids: number[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

interface FavoritesButtonProps {
  characterId: number;
  characterName: string;
}

export default function FavoritesButton({
  characterId,
  characterName,
}: FavoritesButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsFavorite(getFavorites().includes(characterId));
  }, [characterId]);

  function toggle() {
    const favorites = getFavorites();
    const newFavorites = favorites.includes(characterId)
      ? favorites.filter((id) => id !== characterId)
      : [...favorites, characterId];
    setFavorites(newFavorites);
    setIsFavorite(newFavorites.includes(characterId));
  }

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all font-medium text-sm
        ${
          isFavorite
            ? "bg-yellow-500/20 border-yellow-400 text-yellow-400 hover:bg-yellow-500/10"
            : "border-portal-dark text-foreground/60 hover:border-portal hover:text-portal"
        }`}
      aria-label={
        isFavorite
          ? `Remove ${characterName} from favorites`
          : `Add ${characterName} to favorites`
      }
    >
      <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span>
      {isFavorite ? "Favorited" : "Favorite"}
    </button>
  );
}
