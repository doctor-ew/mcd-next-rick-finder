import type { ApiResponse, Character, CharacterFilters } from "./types";

const BASE_URL = "https://rickandmortyapi.com/api";

export async function fetchCharacters(
  filters: CharacterFilters = {}
): Promise<ApiResponse<Character>> {
  const params = new URLSearchParams();

  if (filters.name) params.set("name", filters.name);
  if (filters.status) params.set("status", filters.status);
  if (filters.species) params.set("species", filters.species);
  if (filters.page) params.set("page", String(filters.page));

  const query = params.toString();
  const url = `${BASE_URL}/character${query ? `?${query}` : ""}`;

  const res = await fetch(url, { next: { revalidate: 3600 } });

  if (!res.ok) {
    if (res.status === 404) {
      // No results found
      return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
    }
    throw new Error(`Failed to fetch characters: ${res.status}`);
  }

  return res.json();
}

export async function fetchCharacterById(id: number): Promise<Character> {
  const res = await fetch(`${BASE_URL}/character/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Character not found: ${res.status}`);
  }

  return res.json();
}
