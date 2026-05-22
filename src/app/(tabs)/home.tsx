import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useContext, useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { CartContext } from "../../../context/CartContext";

const restaurants = [
  {
    id: 1,
    name: "Napoli Pizza",
    cuisine: "Italian",
    price: 549,
    rating: "4.8",
    delivery: "22 min",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000",
  },

  {
    id: 2,
    name: "Bombay Spice",
    cuisine: "Indian",
    price: 299,
    rating: "4.9",
    delivery: "14 min",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=1000",
  },

  {
    id: 3,
    name: "Tokyo Ramen",
    cuisine: "Japanese",
    price: 499,
    rating: "4.8",
    delivery: "20 min",
    image:
      "https://images.unsplash.com/photo-1614563637806-1d0e645e0940?w=1000",
  },

  {
    id: 4,
    name: "Dragon Wok",
    cuisine: "Chinese",
    price: 459,
    rating: "4.7",
    delivery: "19 min",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=1000",
  },

  {
    id: 5,
    name: "Cloud 9 Desserts",
    cuisine: "Desserts",
    price: 349,
    rating: "4.9",
    delivery: "10 min",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000",
  },

  {
    id: 6,
    name: "Cafe Mocha",
    cuisine: "Coffee",
    price: 249,
    rating: "4.7",
    delivery: "11 min",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000",
  },

  {
    id: 7,
    name: "Taco Club",
    cuisine: "Mexican",
    price: 349,
    rating: "4.6",
    delivery: "20 min",
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1000",
  },

  {
    id: 8,
    name: "Ocean Grill",
    cuisine: "Seafood",
    price: 749,
    rating: "4.9",
    delivery: "25 min",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000",
  },

  {
    id: 9,
    name: "Seoul Kitchen",
    cuisine: "Korean",
    price: 599,
    rating: "4.8",
    delivery: "20 min",
    image:
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1000",
  },

  {
    id: 10,
    name: "Thai Bowl",
    cuisine: "Thai",
    price: 449,
    rating: "4.7",
    delivery: "18 min",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1000",
  },
];

export default function Home() {
  const { cart, dark, updateTheme } = useContext(CartContext);

  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants = restaurants.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.cuisine.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: dark ? "#09090B" : "#F8F8F8",
      }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            padding: 20,
          }}
        >
          <View
            style={{
              flexDirection: "row",

              justifyContent: "space-between",

              alignItems: "center",
            }}
          >
            <View>
              <Text
                style={{
                  color: dark ? "#777" : "#666",
                }}
              >
                Deliver to
              </Text>

              <Text
                style={{
                  fontSize: 30,

                  fontWeight: "700",

                  color: dark ? "white" : "black",
                }}
              >
                Armaan 👋
              </Text>
            </View>

            <View
              style={{
                flexDirection: "row",
              }}
            >
              <TouchableOpacity
                onPress={() => updateTheme(dark ? "light" : "dark")}
                style={{
                  width: 56,

                  height: 56,

                  borderRadius: 28,

                  backgroundColor: dark ? "#18181B" : "white",

                  justifyContent: "center",

                  alignItems: "center",

                  marginRight: 12,
                }}
              >
                <Ionicons
                  name={dark ? "sunny" : "moon"}
                  size={24}
                  color={dark ? "white" : "black"}
                />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push("/cart")}
                style={{
                  width: 56,

                  height: 56,

                  borderRadius: 28,

                  backgroundColor: dark ? "#18181B" : "white",

                  justifyContent: "center",

                  alignItems: "center",
                }}
              >
                <Ionicons
                  name="bag-outline"
                  size={24}
                  color={dark ? "white" : "black"}
                />

                {cart.length > 0 && (
                  <View
                    style={{
                      position: "absolute",

                      top: 8,

                      right: 8,

                      backgroundColor: "#FF7A00",

                      width: 18,

                      height: 18,

                      borderRadius: 9,

                      justifyContent: "center",

                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 10,

                        fontWeight: "700",

                        color: "white",
                      }}
                    >
                      {cart.length}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              backgroundColor: dark ? "#18181B" : "white",

              marginTop: 24,

              padding: 18,

              borderRadius: 22,

              flexDirection: "row",

              alignItems: "center",
            }}
          >
            <Ionicons name="search" size={22} color="#777" />

            <TextInput
              placeholder="Search food..."
              placeholderTextColor="#777"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={{
                marginLeft: 12,

                color: dark ? "white" : "black",

                flex: 1,
              }}
            />
          </View>

          <Text
            style={{
              fontSize: 26,

              fontWeight: "700",

              marginTop: 35,

              color: dark ? "white" : "black",
            }}
          >
            Trending 🔥
          </Text>

          <FlatList
            horizontal
            data={filteredRestaurants.slice(0, 6)}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/restaurant/[id]",

                    params: item as any,
                  })
                }
              >
                <View
                  style={{
                    width: 280,

                    backgroundColor: dark ? "#18181B" : "white",

                    marginTop: 20,

                    marginRight: 16,

                    borderRadius: 28,

                    overflow: "hidden",
                  }}
                >
                  <Image
                    source={{
                      uri: item.image,
                    }}
                    style={{
                      height: 180,
                    }}
                  />

                  <View
                    style={{
                      padding: 18,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 24,

                        fontWeight: "700",

                        color: dark ? "white" : "black",
                      }}
                    >
                      {item.name}
                    </Text>

                    <Text
                      style={{
                        color: dark ? "#aaa" : "#666",
                      }}
                    >
                      {item.cuisine}
                    </Text>

                    <Text
                      style={{
                        color: dark ? "#aaa" : "#666",
                      }}
                    >
                      ⭐ {item.rating}·{item.delivery}
                    </Text>

                    <Text
                      style={{
                        fontSize: 22,

                        marginTop: 8,

                        color: dark ? "white" : "black",
                      }}
                    >
                      ₹{item.price}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />

          <Text
            style={{
              fontSize: 26,

              fontWeight: "700",

              marginTop: 35,

              color: dark ? "white" : "black",
            }}
          >
            Nearby
          </Text>

          {filteredRestaurants.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() =>
                router.push({
                  pathname: "/restaurant/[id]",

                  params: item as any,
                })
              }
            >
              <View
                style={{
                  backgroundColor: dark ? "#18181B" : "white",

                  padding: 16,

                  borderRadius: 24,

                  marginTop: 18,

                  flexDirection: "row",

                  alignItems: "center",
                }}
              >
                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={{
                    width: 110,

                    height: 110,

                    borderRadius: 20,
                  }}
                />

                <View
                  style={{
                    marginLeft: 16,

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
                      color: dark ? "#aaa" : "#666",
                    }}
                  >
                    {item.cuisine}
                  </Text>

                  <Text
                    style={{
                      color: dark ? "#aaa" : "#666",
                    }}
                  >
                    ⭐ {item.rating}
                  </Text>

                  <Text
                    style={{
                      marginTop: 4,

                      color: dark ? "white" : "black",
                    }}
                  >
                    ₹{item.price}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
