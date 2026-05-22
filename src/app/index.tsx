import { Text, TouchableOpacity, ActivityIndicator } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { router } from "expo-router";

import { LinearGradient } from "expo-linear-gradient";

import { useContext, useEffect } from "react";

import { AuthContext } from "../../context/AuthContext";

export default function () {
  const { user, loading } = useContext(AuthContext);

  useEffect(() => {
    if (loading) return;

    if (user) {
      router.replace("/(tabs)/home");
    }
  }, [user, loading]);

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,

          justifyContent: "center",

          alignItems: "center",

          backgroundColor: "#09090B",
        }}
      >
        <ActivityIndicator size="large" color="#FF7A00" />
      </SafeAreaView>
    );
  }

  return (
    <LinearGradient
      colors={["#0B0F14", "#1D2430"]}
      style={{
        flex: 1,
      }}
    >
      <SafeAreaView
        style={{
          flex: 1,

          padding: 30,

          justifyContent: "center",
        }}
      >
        <Text
          style={{
            fontSize: 90,
          }}
        >
          🍔
        </Text>

        <Text
          style={{
            fontSize: 52,

            fontWeight: "700",

            color: "white",
          }}
        >
          Foodly
        </Text>

        <Text
          style={{
            fontSize: 18,

            color: "#aaa",

            marginTop: 10,
          }}
        >
          Luxury food delivery experience
        </Text>

        <TouchableOpacity
          onPress={() => router.replace("/login")}
          style={{
            backgroundColor: "#FF7A00",

            padding: 20,

            borderRadius: 24,

            marginTop: 40,
          }}
        >
          <Text
            style={{
              textAlign: "center",

              fontWeight: "700",

              color: "white",
            }}
          >
            Get Started
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
}
