import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '@/app/index';
import PokemonDetailScreen from '@/app/pokemon/[id]';

export type HomeStackParamList = {
  Home: undefined;
  PokemonDetails: {
    id: number;
  };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="PokemonDetails"
        component={PokemonDetailScreen}
      />
    </Stack.Navigator>
  );
}