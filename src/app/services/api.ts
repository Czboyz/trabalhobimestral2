const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemons = async () => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=50`);

  const data = await response.json();

  return data.results;
};

export const fetchPokemonByName = async (name: string) => {
  const response = await fetch(`${BASE_URL}/pokemon/${name}`);

  return await response.json();
};
