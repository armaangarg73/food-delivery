import "react-native-reanimated";

import { Stack } from "expo-router";

import { StatusBar } from "expo-status-bar";

import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider } from "../../context/AuthContext";

import { CartProvider } from "../../context/CartContext";

import { useContext } from "react";

import { CartContext } from "../../context/CartContext";

function Layout() {
  const { dark } = useContext(CartContext);

  return (
    <>
      <StatusBar style={dark ? "light" : "dark"} />

      <Stack
        screenOptions={{
          headerShown: false,

          animation: "fade",
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <CartProvider>
        <SafeAreaProvider>
          <Layout />
        </SafeAreaProvider>
      </CartProvider>
    </AuthProvider>
  );
}
