import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AddEntryScreen from "../screens/AddEntryScreen";
import HomeScreen from "../screens/HomeScreen";
import EntryDetailScreen from "../screens/EntryDetailScreen";

const Stack = createStackNavigator();

export default function AppNavigator(){
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="MeuDiario" component={HomeScreen} />
                <Stack.Screen name="AddEntry" component={AddEntryScreen} options={{ title: 'Adicionar Entrada'}} />
                <Stack.Screen name="EntryDetail" component={EntryDetailScreen} options={({ route }) => ({ title: route.params.entry.title})} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}