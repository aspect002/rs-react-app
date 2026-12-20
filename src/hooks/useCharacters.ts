import { useEffect, useState } from 'react';
import { fetchCharacters, type Character } from '../api/characters';

export const useCharacters = (page: number, search: string) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetchCharacters(page, search)
      .then((data) => {
        if (!isCancelled) {
          setError(null);
          setCharacters(data.results);
          setTotalPages(data.info.pages);
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load characters');
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [page, search]);

  return { characters, totalPages, isLoading, setIsLoading, error };
};
