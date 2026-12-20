import { useState, type SubmitEvent } from 'react';
import { Outlet } from 'react-router';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import { SearchForm } from '../components/SearchForm';
import { useCatalogSearchParams } from '../hooks/useCatalogSearchParams';
import { useCharacters } from '../hooks/useCharacters';
import './CatalogPage.css';

export const CatalogPage = () => {
  const { page, search, searchQuery, updateSearch, updatePage } = useCatalogSearchParams();
  const [searchInput, setSearchInput] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);
  const { characters, totalPages, isLoading, setIsLoading, error } = useCharacters(page, search);

  if (prevSearch !== search) {
    setPrevSearch(search);
    setSearchInput(search);
  }

  const handleSearchSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (updateSearch(searchInput.trim())) setIsLoading(true);
  };

  const handlePageChange = (newPage: number) => {
    setIsLoading(true);
    updatePage(newPage);
  };

  return (
    <>
      <h1>Character Catalog</h1>
      <SearchForm value={searchInput} onChange={setSearchInput} onSubmit={handleSearchSubmit} />
      {isLoading && <p>Loading...</p>}
      {!isLoading && error !== null && <p>{error}</p>}
      {!isLoading && !error && characters.length === 0 && <p>No characters found.</p>}
      <div className="catalog-layout">
        {!isLoading && !error && characters.length > 0 && (
          <div>
            <CharacterList characters={characters} searchQuery={searchQuery} />
            <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
          </div>
        )}
        <Outlet />
      </div>
    </>
  );
};
