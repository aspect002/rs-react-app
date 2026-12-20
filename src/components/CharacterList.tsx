import { Link } from 'react-router';
import { type Character } from '../api/characters';

interface CharacterListProps {
  characters: Character[];
  searchQuery: string;
}

export const CharacterList = ({ characters, searchQuery }: CharacterListProps) => (
  <ul>
    {characters.map((character) => (
      <li key={character.id}>
        <Link to={`/characters/${character.id}?${searchQuery}`}>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>
            {character.status} — {character.species}
          </p>
        </Link>
      </li>
    ))}
  </ul>
);
