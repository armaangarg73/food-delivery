import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useContext } from "react";

import { CartContext } from "../../context/CartContext";

export default function () {
  const {
    cart,

    checkout,

    success,

    message,

    removeFromCart,

    clearCart,

    dark,
  } = useContext(CartContext);

  const total = cart.reduce(
    (a: any, b: any) => a + b.price,

    0,
  );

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
        {success && (
          <View
            style={{
              backgroundColor: "#22C55E",

              padding: 18,

              borderRadius: 20,

              marginBottom: 20,
            }}
          >
            <Text
              style={{
                color: "white",

                fontWeight: "700",

                textAlign: "center",
              }}
            >
              {message}
            </Text>
          </View>
        )}

        <Text
          style={{
            fontSize: 34,

            fontWeight: "700",

            color: dark ? "white" : "black",
          }}
        >
          Cart 🛒
        </Text>

        {cart.length === 0 ? (
          <View
            style={{
              marginTop: 120,

              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontSize: 24,

                fontWeight: "700",

                color: "#888",
              }}
            >
              Your cart is empty 😔
            </Text>

            <Text
              style={{
                marginTop: 10,

                color: "#666",
              }}
            >
              Add delicious food first
            </Text>
          </View>
        ) : (
          cart.map((item: any, index: number) => (
            <View
              key={index}
              style={{
                backgroundColor: dark ? "#18181B" : "white",

                padding: 18,

                borderRadius: 24,

                marginTop: 20,

                flexDirection: "row",

                alignItems: "center",
              }}
            >
              <Image
                source={{
                  uri: item.image,
                }}
                style={{
                  width: 100,

                  height: 100,

                  borderRadius: 20,
                }}
              />

              <View
                style={{
                  marginLeft: 18,

                  flex: 1,
                }}
              >
                <Text
                  style={{
                    fontSize: 22,

                    fontWeight: "700",

                    color: dark ? "white" : "black",
                  }}
                >
                  {item.name}
                </Text>

                <Text
                  style={{
                    marginTop: 6,

                    color: "#aaa",
                  }}
                >
                  ₹{item.price}
                </Text>

                <TouchableOpacity
                  onPress={() => removeFromCart(index)}
                  style={{
                    marginTop: 12,

                    backgroundColor: "#EF4444",

                    padding: 8,

                    borderRadius: 12,

                    width: 80,
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",

                      color: "white",

                      fontWeight: "700",
                    }}
                  >
                    Delete
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {cart.length > 0 && (
          <View
            style={{
              marginTop: 40,
            }}
          >
            <Text
              style={{
                fontSize: 32,

                fontWeight: "700",

                color: dark ? "white" : "black",
              }}
            >
              Total: ₹{total}
            </Text>

            <TouchableOpacity
              onPress={clearCart}
              style={{
                backgroundColor: "#27272A",

                padding: 18,

                borderRadius: 20,

                marginTop: 20,
              }}
            >
              <Text
                style={{
                  textAlign: "center",

                  fontWeight: "700",

                  color: "white",
                }}
              >
                Clear Cart
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={checkout}
              style={{
                backgroundColor: "#22C55E",

                padding: 22,

                borderRadius: 24,

                marginTop: 20,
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
                Checkout
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
