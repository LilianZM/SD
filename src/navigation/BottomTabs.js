import React from "react";
import { Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import InicioScreen from "../screens/InicioScreen";
import CarrerasScreen from "../screens/CarrerasScreen";
import AdmisionesScreen from "../screens/AdmisionesScreen";
import ContactoScreen from "../screens/ContactoScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#000000ff" },
        tabBarActiveTintColor: "#ffcc00ff",
        tabBarInactiveTintColor: "#ffffff",
      }}
    >
      <Tab.Screen
        name="Inicio"
        component={InicioScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/Inicio.png")}
              style={{ width: 24, height: 24, tintColor: focused ? "#ffcc00ff" : "#ffffff" }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Carreras"
        component={CarrerasScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/Carreras.png")}
              style={{ width: 24, height: 24, tintColor: focused ? "#ffcc00ff" : "#ffffff" }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Admisiones"
        component={AdmisionesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/Admisiones.png")}
              style={{ width: 24, height: 24, tintColor: focused ? "#ffcc00ff" : "#ffffff" }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Contacto"
        component={ContactoScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/Contacto.png")}
              style={{ width: 24, height: 24, tintColor: focused ? "#ffcc00ff" : "#ffffff" }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
