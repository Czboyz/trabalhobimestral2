import { useContext, useEffect, useState } from "react";

import {
    ActivityIndicator,
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useRoute } from "@react-navigation/native";

import { fetchPokemonByName } from "../../services/api";

import { FavoritesContext } from "../../contexts/FavoritesContext";

export function Details() {
  const route = useRoute<any>();

  const { pokemonName } = route.params;

  const [pokemon, setPokemon] = useState<any>();

  const [loading, setLoading] = useState(true);

  const { favorites, addFavorite, removeFavorite } =
    useContext(FavoritesContext);

  useEffect(() => {
    loadPokemon();
  }, []);

  async function loadPokemon() {
    const data = await fetchPokemonByName(pokemonName);

    setPokemon(data);

    setLoading(false);
  }

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  const isFavorite = favorites.some((fav: any) => fav.id === pokemon.id);

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        source={{
          uri: pokemon.sprites.front_default,
        }}
        style={{
          width: 200,
          height: 200,
        }}
      />

      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
        }}
      >
        {pokemon.name}
      </Text>

      <Text>Altura: {pokemon.height}</Text>

      <Text>Peso: {pokemon.weight}</Text>

      <TouchableOpacity
        onPress={() =>
          isFavorite
            ? removeFavorite(pokemon.id)
            : addFavorite({
                id: pokemon.id,
                name: pokemon.name,
              })
        }
        style={{
          marginTop: 20,
          backgroundColor: isFavorite ? "red" : "green",
          padding: 15,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "#fff" }}>
          {isFavorite ? "Remover Favorito" : "Favoritar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
