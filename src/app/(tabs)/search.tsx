import { SafeAreaView } from "react-native-safe-area-context";

import {
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

import { useContext, useState } from "react";

import { router } from "expo-router";

import { CartContext } from "../../../context/CartContext";

export default function () {
  const { dark } = useContext(CartContext);

  const [query, setQuery] = useState("");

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

  const filtered = restaurants.filter((r) =>
    r.name
      .toLowerCase()

      .includes(query.toLowerCase()),
  );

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
        placeholder="Search..."
        value={query}
        onChangeText={setQuery}
        style={{
          backgroundColor: dark ? "#18181B" : "white",

          padding: 20,

          borderRadius: 20,

          marginTop: 20,

          color: dark ? "white" : "black",
        }}
        placeholderTextColor="#777"
      />

      <ScrollView>
        {filtered.map((item: any) => (
          <TouchableOpacity
            key={item.id}
            onPress={() =>
              router.push({
                pathname: "/restaurant/[id]",

                params: item,
              })
            }
            style={{
              backgroundColor: dark ? "#18181B" : "white",

              padding: 16,

              borderRadius: 20,

              marginTop: 20,

              flexDirection: "row",
            }}
          >
            <Image
              source={{
                uri: item.image,
              }}
              style={{
                width: 80,

                height: 80,

                borderRadius: 16,
              }}
            />

            <View
              style={{
                marginLeft: 16,
              }}
            >
              <Text
                style={{
                  fontSize: 20,

                  fontWeight: "700",

                  color: dark ? "white" : "black",
                }}
              >
                {item.name}
              </Text>

              <Text
                style={{
                  color: "#777",
                }}
              >
                ⭐ {item.rating}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
