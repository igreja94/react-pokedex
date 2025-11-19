import { useQuery } from '@tanstack/react-query';
import { PokemonList } from '../components';
import { pokemonList } from '../data';
import type { PokemonResultDto } from '../types/pokeApi';

type ListPageProps = {};

async function fetcher<T>(uri: string): Promise<T> {
  const response = await fetch(uri);
  if (!response.ok) throw new Error("Could not fetch data!");
  return response.json();
}

async function mockFetcher<T>(url: string): Promise<T> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return pokemonList as T;
}

export default function ListPage({ }: ListPageProps) {

  const { data, isPending, isError } = useQuery({
    queryKey: ['pokelist'],
    queryFn: () => fetcher<PokemonResultDto>(
      'https://pokeapi.co/api/v2/pokemon?limit=200'
    ),
  });

  if (isPending)
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <div>Loading Pokemon...</div>
      </div>
    );

  if (isError)
    return (
      <div className="error-container">
        <div>⚠️ Error loading Pokemon data</div>
        <div>Please try again later</div>
      </div>
    );

  return (
    <>
      <h1>Pokemon Collection</h1>
      <div className="content-card" style={{ padding: '0' }}>
        <PokemonList list={data?.results || []} />
      </div>
    </>
  );
}