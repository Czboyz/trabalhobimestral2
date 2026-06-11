import { NavigationContainer } from "@react-navigation/native";
import { FavoritesProvider } from "./src/contexts/FavoritesContext";
import { Routes } from "./src/routes";

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <Routes />
      </NavigationContainer>
    </FavoritesProvider>
  );
}
