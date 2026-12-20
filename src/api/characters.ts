export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
}

export interface CharactersResponse {
  info: { pages: number; count: number };
  results: Character[];
}

export const fetchCharacters = async (
  page: number,
  search: string = '',
): Promise<CharactersResponse> => {
  const params = new URLSearchParams();
  params.set('page', String(page));
  const trimmedSearch = search.trim();
  if (trimmedSearch) {
    params.set('name', trimmedSearch);
  }
  const response = await fetch(`https://rickandmortyapi.com/api/character?${params.toString()}`);
  if (response.status === 404) {
    return { info: { pages: 0, count: 0 }, results: [] };
  }
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  return response.json() as Promise<CharactersResponse>;
};

export const fetchCharacterById = async (id: string): Promise<Character> => {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character/${encodeURIComponent(id)}`,
  );
  if (!response.ok) {
    throw new Error('Failed to fetch character');
  }
  return response.json() as Promise<Character>;
};
