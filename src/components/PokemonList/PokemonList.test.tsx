import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PokemonList from './PokemonList';
import type { Pokemon } from '../../types/pokemon';

describe('PokemonList', () => {
  it('displays pokemon names', () => {
    const pokemons: Pokemon[] = [
      { name: 'Pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
      { name: 'Charizard', url: 'https://pokeapi.co/api/v2/pokemon/6/' }
    ];
    
    render(<PokemonList list={pokemons} />);
    
    expect(screen.getByText('Pikachu')).toBeInTheDocument();
    expect(screen.getByText('Charizard')).toBeInTheDocument();
  });

  it('renders empty list when no pokemons provided', () => {
    render(<PokemonList list={[]} />);
    
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
    expect(list.children).toHaveLength(0);
  });
});