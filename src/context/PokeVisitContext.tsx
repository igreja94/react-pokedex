import { createContext, useContext, useReducer, type PropsWithChildren } from 'react';
import { initialState, pokeVisitReducer, type PokeVisitState } from '../state/usePokeVisit';

type AddPokeVisitAction = {
  type: "add";
  value: string;
};

type ResetPokeVisitAction = {
  type: "reset";
};

type PokeVisitAction = AddPokeVisitAction | ResetPokeVisitAction;

type PokeVisitContextType = {
  state: PokeVisitState;
  dispatch: React.Dispatch<PokeVisitAction>;
};

const PokeVisitContext = createContext<PokeVisitContextType | null>(null);

export function PokeVisitProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(pokeVisitReducer, initialState);
  
  return (
    <PokeVisitContext.Provider value={{ state, dispatch }}>
      {children}
    </PokeVisitContext.Provider>
  );
}

export function usePokeVisit() {
  const context = useContext(PokeVisitContext);
  if (!context) {
    throw new Error('usePokeVisit must be used within a PokeVisitProvider');
  }
  return context;
}