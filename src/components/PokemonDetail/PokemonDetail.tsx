import { useEffect } from 'react';
import styles from './PokemonDetail.module.css';
import { usePokeVisit } from '../../context/PokeVisitContext';

type PokemonData = {
  name: string;
  sprites: {
    front_shiny: string;
  };
};

type PokemonDetailProps = {
  pokemonData?: PokemonData;
  pokemonName?: string;
};

export default function PokemonDetail({ pokemonData, pokemonName }: PokemonDetailProps) {
  const { state, dispatch } = usePokeVisit();



  useEffect(() => {
    if (pokemonName && !state.includes(pokemonName)) {
      dispatch({ type: "add", value: pokemonName });
    }
  }, [pokemonName, state, dispatch]);  
  
  return (
    <>
      {pokemonData ? (
        <div>
          <h2 className={styles.pokemonName}>
            {pokemonData.name}
          </h2>

          <div className={styles.imageContainer}>
            <img
              src={pokemonData.sprites.front_shiny}
              alt={`${pokemonData.name} sprite`}
              className={styles.pokemonImage}
            />
          </div>

          <p className={styles.shinyDescription}>This is the shiny version of {pokemonData.name}!</p>
        </div>
      ) : (
        <div>
          <h2>Pokemon Not Found</h2>
          <p>Sorry, we don't have details for "{pokemonName}" yet.</p>
        </div>
      )}
    </>
  );
}