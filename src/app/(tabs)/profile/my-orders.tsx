import { useContext } from "react";

import { CartContext } from "../../../../context/CartContext";

import { SafeAreaView } from "react-native-safe-area-context";

import { Image, ScrollView, Text, View } from "react-native";

export default function () {
  const { orders , dark } = useContext(CartContext);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: dark ? "#09090B" : "#F8F8F8",
      }}
    >
      <ScrollView
        style={{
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
          My Orders
        </Text>

        {orders.length === 0 ? (
          <Text
            style={{
              marginTop: 100,

              textAlign: "center",

              color: "#777",

              fontSize: 22,
            }}
          >
            No orders yet 🍔
          </Text>
        ) : (
          orders.map((item: any, index: number) => (
            <View
              key={index}
              style={{
                backgroundColor: dark ? "#18181B" : "white",

                padding: 18,

                borderRadius: 24,

                marginTop: 20,

                flexDirection: "row",
              }}
            >
              <Image
                source={{
                  uri: item.image,
                }}
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: 18,
                }}
              />

              <View
                style={{
                  marginLeft: 16,
                }}
              >
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: "700",
                    color: "white",
                  }}
                >
                  {item.name}
                </Text>

                <Text
                  style={{
                    color: "#aaa",
                  }}
                >
                  ₹{item.price}
                </Text>

                <Text
                  style={{
                    fontWeight: "700",

                    color:
                      (item.status || "Delivered") === "Delivered"
                        ? "#22C55E"
                        : (item.status || "Delivered") === "Preparing"
                          ? "#F59E0B"
                          : "#3B82F6",
                  }}
                >
                  {item.status || "Delivered"}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
