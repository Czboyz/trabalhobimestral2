import { createContext, ReactNode, useReducer } from "react";

type Pokemon = {
  id: number;
  name: string;
};

type Action =
  | { type: "ADD_FAVORITE"; payload: Pokemon }
  | { type: "REMOVE_FAVORITE"; payload: number };

function reducer(state: Pokemon[], action: Action) {
  switch (action.type) {
    case "ADD_FAVORITE":
      const exists = state.find((pokemon) => pokemon.id === action.payload.id);

      if (exists) return state;

      return [...state, action.payload];

    case "REMOVE_FAVORITE":
      return state.filter((pokemon) => pokemon.id !== action.payload);

    default:
      return state;
  }
}

export const FavoritesContext = createContext<any>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, dispatch] = useReducer(reducer, []);

  function addFavorite(pokemon: Pokemon) {
    dispatch({
      type: "ADD_FAVORITE",
      payload: pokemon,
    });
  }

  function removeFavorite(id: number) {
    dispatch({
      type: "REMOVE_FAVORITE",
      payload: id,
    });
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
