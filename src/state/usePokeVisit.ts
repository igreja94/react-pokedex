export type PokeVisitState = string[];
export const initialState: PokeVisitState = [];

export type AddPokeVisitAction = {
  type: "add";
  value: string;
};

export type ResetPokeVisitAction = {
  type: "reset";
};

type PokeVisitAction = AddPokeVisitAction | ResetPokeVisitAction;

export function pokeVisitReducer(
  state: PokeVisitState,
  action: PokeVisitAction
): PokeVisitState {
  switch (action.type) {
    case "add":
      console.log("Adding visited pokemon:", action.value);
      return [...state, action.value];
    case "reset":
      console.log("Resetting visited pokemon list");
      return initialState;
    default:
      throw new Error("unknown action type");
  }
}  