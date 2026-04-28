import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoadingScreen from "./pages/SplashLoading";
import Usuario from "./pages/Usuario";
import Home from "./pages/Home";
import Agendamento from "./pages/Agendamento";
import Barbeiro from "./pages/Barbeiro";
import LoginBarbeiro from "./pages/LoginBarbeiro";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Loading">
        <Stack.Screen 
          name="Loading" 
          component={LoadingScreen} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Usuario"
          component={Usuario}
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Home"
          component={Home}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Agendamento" 
          component={Agendamento} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
        name="Barbeiro" 
        component={Barbeiro}
        />

        <Stack.Screen 
        name="LoginBarbeiro"
        component={LoginBarbeiro}
        options={{ headerShown: false }}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );

}