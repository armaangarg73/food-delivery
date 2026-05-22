import { useContext } from "react";

import { CartContext } from "../../../../context/CartContext";

import { SafeAreaView } from "react-native-safe-area-context";

import { View, Text, Switch, ScrollView } from "react-native";

export default function () {
  const {
    theme,
    dark,

    updateTheme,

    settings,
    updateSettings,
  } = useContext(CartContext);

  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: dark ? "#09090B" : "#F5F5F5",
      }}
    >
      <ScrollView
        style={{
          padding: 24,
        }}
      >
        <Text
          style={{
            fontSize: 34,

            fontWeight: "700",

            color: dark ? "white" : "black",
          }}
        >
          Settings ⚙️
        </Text>

        <Text
          style={{
            marginTop: 8,

            fontSize: 16,

            color: dark ? "#aaa" : "#666",
          }}
        >
          Manage preferences & app behavior
        </Text>

        <View
          style={{
            backgroundColor: dark ? "#18181B" : "white",

            padding: 22,

            borderRadius: 24,

            marginTop: 30,

            flexDirection: "row",

            justifyContent: "space-between",

            alignItems: "center",
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 18,

                fontWeight: "700",

                color: dark ? "white" : "black",
              }}
            >
              Dark Mode
            </Text>

            <Text
              style={{
                marginTop: 6,

                color: dark ? "#aaa" : "#777",
              }}
            >
              Switch app appearance
            </Text>
          </View>

          <Switch
            value={dark}
            onValueChange={(v) => updateTheme(v ? "dark" : "light")}
          />
        </View>

        {[
          ["Notifications", "notifications", "Receive order updates"],

          ["Biometric Login", "biometric", "Secure login"],

          ["Location Access", "location", "Nearby restaurants"],
        ].map((item: any) => (
          <View
            key={item[0]}
            style={{
              backgroundColor: dark ? "#18181B" : "white",

              padding: 22,

              borderRadius: 24,

              marginTop: 20,

              flexDirection: "row",

              justifyContent: "space-between",

              alignItems: "center",
            }}
          >
            <View>
              <Text
                style={{
                  fontSize: 18,

                  fontWeight: "700",

                  color: dark ? "white" : "black",
                }}
              >
                {item[0]}
              </Text>

              <Text
                style={{
                  marginTop: 6,

                  color: dark ? "#aaa" : "#777",
                }}
              >
                {item[2]}
              </Text>
            </View>

            <Switch
              value={settings[item[1]]}
              onValueChange={(v) =>
                updateSettings({
                  ...settings,

                  [item[1]]: v,
                })
              }
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
