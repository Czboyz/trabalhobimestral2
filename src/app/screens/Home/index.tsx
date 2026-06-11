import { useContext, useEffect, useState } from "react";

import {
    ActivityIndicator,
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import { fetchPokemons } from "../../services/api";

import { FavoritesContext } from "../../contexts/FavoritesContext";

export function Home() {
  const navigation = useNavigation<any>();

  const { favorites } = useContext(FavoritesContext);

  const [pokemons, setPokemons] = useState<any[]>([]);

  const [filtered, setFiltered] = useState<any[]>([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPokemons();
  }, []);

  useEffect(() => {
    const result = pokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(search.toLowerCase()),
    );

    setFiltered(result);
  }, [search, pokemons]);

  async function loadPokemons() {
    try {
      const data = await fetchPokemons();

      setPokemons(data);
      setFiltered(data);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <View style={{ flex: 1, padding: 15 }}>
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
        }}
      >
        Pokémons Favoritos:
        {favorites.length}
      </Text>

      <TextInput
        placeholder="Pesquisar Pokémon"
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          marginVertical: 10,
          padding: 10,
          borderRadius: 10,
        }}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("Details", {
                pokemonName: item.name,
              })
            }
          >
            <Text
              style={{
                padding: 15,
                fontSize: 18,
              }}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
