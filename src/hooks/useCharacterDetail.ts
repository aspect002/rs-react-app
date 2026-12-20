import { useEffect, useState } from 'react';
import { fetchCharacterById, type Character } from '../api/characters';

export const useCharacterDetail = (id: string | undefined) => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(id));
  const [error, setError] = useState<string | null>(null);
  const [prevId, setPrevId] = useState(id);

  if (prevId !== id) {
    setPrevId(id);
    setIsLoading(Boolean(id));
    setError(null);
  }

  useEffect(() => {
    if (!id) return;

    let isCancelled = false;

    fetchCharacterById(id)
      .then((data) => {
        if (!isCancelled) {
          setError(null);
          setCharacter(data);
        }
      })
      .catch((err: unknown) => {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load character');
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
  }, [id]);

  return { character, isLoading, error };
};
