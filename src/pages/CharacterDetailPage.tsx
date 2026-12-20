import { Link, useParams, useSearchParams } from 'react-router';
import { useCharacterDetail } from '../hooks/useCharacterDetail';

export const CharacterDetailPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { character, isLoading, error } = useCharacterDetail(id);

  return (
    <aside className="character-detail">
      <Link to={`/characters?${searchParams.toString()}`}>Close</Link>

      {isLoading && <p>Loading character...</p>}
      {!isLoading && error !== null && <p>{error}</p>}

      {!isLoading && !error && character !== null && (
        <div>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
        </div>
      )}
    </aside>
  );
};
