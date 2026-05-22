import { useContext } from "react";

import { AuthContext } from "../../context/AuthContext";

import { router } from "expo-router";

import { SafeAreaView } from "react-native-safe-area-context";

import { View, Text, TouchableOpacity } from "react-native";

export default function () {
  const { login } = useContext(AuthContext);

  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: "#09090B",

        justifyContent: "center",

        padding: 24,
      }}
    >
      <Text
        style={{
          fontSize: 40,

          fontWeight: "700",

          color: "white",
        }}
      >
        Food Delivery
      </Text>

      <Text
        style={{
          color: "#aaa",

          marginTop: 10,
        }}
      >
        Premium delivery experience
      </Text>

      <TouchableOpacity
        onPress={async () => {
          await login();

          router.replace("/(tabs)/home");
        }}
        style={{
          backgroundColor: "#FF7A00",

          padding: 22,

          borderRadius: 24,

          marginTop: 40,
        }}
      >
        <Text
          style={{
            textAlign: "center",

            fontWeight: "700",

            fontSize: 18,

            color: "white",
          }}
        >
          Login
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
