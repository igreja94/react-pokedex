import { initialState, pokeVisitReducer } from "../state/usePokeVisit";
import { useReducer } from "react";

export const usePokeVisit = () => {
  const [state, dispatch] = useReducer(pokeVisitReducer, initialState);
  return { state, dispatch };
};     