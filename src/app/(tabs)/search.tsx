import { SafeAreaView } from "react-native-safe-area-context";

import { Text, TextInput, View } from "react-native";
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";

export default function () {
  const {dark} = useContext(CartContext)
  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: dark ? "#09090B" : "#F8F8F8",

        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 34,

          fontWeight: "700",

          color: dark ? "white" : "black",
        }}
      >
        Search
      </Text>

      <TextInput
        placeholder="Search food..."
        placeholderTextColor="#777"
        style={{
          backgroundColor: dark ? "#18181B" : "white",

          padding: 20,

          borderRadius: 22,

          marginTop: 30,

          color: "white",
        }}
      />
    </SafeAreaView>
  );
}
