import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

const getValidPage = (pageParam: string | null): number => {
  const parsed = Number(pageParam);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
};

export const useCatalogSearchParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = searchParams.get('page');
  const page = getValidPage(pageParam);
  const search = searchParams.get('search') ?? '';

  useEffect(() => {
    if (pageParam !== String(page)) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', '1');
      setSearchParams(nextParams, { replace: true });
    }
  }, [pageParam, searchParams, setSearchParams, page]);

  const updateSearch = (trimmedSearch: string): boolean => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', '1');
    if (trimmedSearch) nextParams.set('search', trimmedSearch);
    else nextParams.delete('search');
    const hasChanged = nextParams.toString() !== searchParams.toString();
    setSearchParams(nextParams);
    return hasChanged;
  };

  const updatePage = (newPage: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(newPage));
    setSearchParams(nextParams);
  };

  return {
    page,
    search,
    searchQuery: searchParams.toString(),
    updateSearch,
    updatePage,
  };
};
