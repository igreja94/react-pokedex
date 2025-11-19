import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { PokemonDetail } from '../components';
import { pokeDetails } from '../data/details';
import type { PokemonDetailDto } from '../types/pokeApi';

async function fetcher<T>(uri: string): Promise<T> {
  const response = await fetch(uri);
  if (!response.ok) throw new Error("Could not fetch data!");
  return response.json();
}

async function mockFetcher<T>(url: string): Promise<T> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const pokemonName = url.split('/').filter(Boolean).pop();
  const mockDetail = pokeDetails.find(pokemon => pokemon.name === pokemonName) || pokeDetails[0];
  return mockDetail as T;
}

export default function DetailPage() {

  const { pokemonName } = useParams();
  const uri = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

  const { data, isPending, isError } = useQuery({
    queryKey: ['pokemondetail', pokemonName],
    queryFn: () => fetcher<PokemonDetailDto>(uri),
  });

  if (isPending)
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <div>Loading Pokemon Details...</div>
      </div>
    );

  if (isError) 
    return (
      <div className="error-container">
        <div>⚠️ Error loading Pokemon details</div>
        <div>Please try again later</div>
      </div>
    );

  return (
    <>
      <h1>Pokemon Details</h1>
      <div className="content-card">
        <PokemonDetail pokemonData={data} pokemonName={pokemonName} />
      </div>
    </>
  );
}