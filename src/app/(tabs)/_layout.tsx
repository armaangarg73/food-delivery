import { Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import { useContext } from "react";

import { CartContext } from "../../../context/CartContext";

export default function () {
  const { orders, dark } = useContext(CartContext);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor: dark ? "#09090B" : "white",

          borderTopWidth: 0,

          height: 70,
        },

        tabBarActiveTintColor: "#FF7A00",

        tabBarInactiveTintColor: "#777",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Search",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",

          tabBarBadge: orders.length > 0 ? orders.length : undefined,

          tabBarBadgeStyle: {
            backgroundColor: "#FF7A00",

            color: "white",

            fontWeight: "700",
          },

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
