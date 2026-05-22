import { SafeAreaView } from "react-native-safe-area-context";

import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { router } from "expo-router";
import { useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import { CartContext } from "../../../../context/CartContext";

export default function () {
  const { dark } = useContext(CartContext);
  const { logout } = useContext(AuthContext);
  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: dark ? "#09090B" : "#F8F8F8",
      }}
    >
      <ScrollView>
        <View
          style={{
            padding: 24,
          }}
        >
          <View
            style={{
              alignItems: "center",

              marginTop: 20,
            }}
          >
            <View
              style={{
                width: 110,

                height: 110,

                borderRadius: 55,

                backgroundColor: "#18181B",

                justifyContent: "center",

                alignItems: "center",

                borderWidth: 3,

                borderColor: "#FF7A00",
              }}
            >
              <Text
                style={{
                  fontSize: 52,
                }}
              >
                🛵
              </Text>
            </View>

            <Text
              style={{
                fontSize: 30,

                fontWeight: "700",

                color: dark ? "white" : "black",

                marginTop: 18,
              }}
            >
              Armaan Garg
            </Text>

            <Text
              style={{
                color: "#aaa",

                marginTop: 6,

                fontSize: 16,
              }}
            >
              Premium Gold Member ⭐
            </Text>

            <View
              style={{
                backgroundColor: dark ? "#18181B" : "white",

                padding: 10,

                paddingHorizontal: 20,

                borderRadius: 30,

                marginTop: 14,
              }}
            >
              <Text
                style={{
                  color: "#FF7A00",

                  fontWeight: "700",
                }}
              >
                Level 8 Foodie
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",

              justifyContent: "space-between",

              marginTop: 35,
            }}
          >
            {[
              ["Orders", "24"],

              ["Saved", "12"],

              ["Reviews", "48"],
            ].map((item: any) => (
              <View
                key={item[0]}
                style={{
                  backgroundColor: "#18181B",

                  padding: 20,

                  borderRadius: 22,

                  width: "31%",

                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 22,

                    fontWeight: "700",

                    color: "white",
                  }}
                >
                  {item[1]}
                </Text>

                <Text
                  style={{
                    color: "#aaa",
                  }}
                >
                  {item[0]}
                </Text>
              </View>
            ))}
          </View>

          <View
            style={{
              marginTop: 40,

              backgroundColor: "#18181B",

              borderRadius: 30,

              padding: 10,
            }}
          >
            {[
              ["My Orders", "receipt-outline", "/profile/my-orders"],

              ["Settings", "settings-outline", "/profile/settings"],

              ["Help", "help-circle-outline", "/profile/help"],

              ["Logout", "log-out-outline", "/"],
            ].map((item: any) => (
              <TouchableOpacity
                key={item[0]}
                onPress={async () => {
                  if (item[0] === "Logout") {
                    await logout();

                    router.replace("/login");

                    return;
                  }

                  router.push(item[2]);
                }}
                style={{
                  flexDirection: "row",

                  alignItems: "center",

                  padding: 20,

                  borderBottomWidth: 0.5,

                  borderColor: "#333",
                }}
              >
                <Ionicons name={item[1]} size={24} color="white" />

                <Text
                  style={{
                    color: "white",

                    fontSize: 18,

                    marginLeft: 16,
                  }}
                >
                  {item[0]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View
            style={{
              backgroundColor: "#FF7A00",

              padding: 25,

              borderRadius: 28,

              marginTop: 40,
            }}
          >
            <Text
              style={{
                fontSize: 22,

                fontWeight: "700",

                color: "white",
              }}
            >
              🎁 Free Delivery Membership
            </Text>

            <Text
              style={{
                color: "white",

                marginTop: 10,
              }}
            >
              Upgrade and save ₹999/month
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
