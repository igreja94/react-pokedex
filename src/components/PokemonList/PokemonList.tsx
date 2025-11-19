import { Link } from 'react-router';
import type { Pokemon } from '../../types/pokemon';
import './PokemonList.css';

type PokemonListProps = {
  list: Pokemon[];
};

export default function PokemonList({ list }: PokemonListProps) {
  return (
    <ul className="pokemon-list">
      {list.map((pokemon) => (
        <li key={pokemon.name}>
          <Link 
            to={`/pokemon/${pokemon.name}`}
            className="pokemon-link"
          >
            {pokemon.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}