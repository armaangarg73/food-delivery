import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useLocalSearchParams } from "expo-router";

import { useContext } from "react";

import { CartContext } from "../../../context/CartContext";

interface MenuItem {
  name: string;

  price: number;

  image: string;
}

const menus = {
  Italian: [
    {
      name: "Margherita Pizza",
      price: 399,
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000",
    },
    {
      name: "Pasta Alfredo",
      price: 349,
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1000",
    },
    {
      name: "Lasagna",
      price: 429,
      image:
        "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000",
    },
    {
      name: "Garlic Bread",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000",
    },
    {
      name: "Risotto",
      price: 379,
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000",
    },
  ],

  Indian: [
    {
      name: "Butter Chicken",
      price: 349,
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000",
    },
    {
      name: "Biryani",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=1000",
    },
    {
      name: "Paneer Tikka",
      price: 279,
      image:
        "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=1000",
    },
    {
      name: "Dal",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1000",
    },
    {
      name: "Naan",
      price: 79,
      image:
        "https://images.unsplash.com/photo-1617692855027-33b14f061079?w=1000",
    },
  ],

  Japanese: [
    {
      name: "Sushi",
      price: 499,
      image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1000",
    },
    {
      name: "Ramen",
      price: 349,
      image:
        "https://images.unsplash.com/photo-1614563637806-1d0e645e0940?w=1000",
    },
    {
      name: "Tempura",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1615361200141-f45040f367be?w=1000",
    },
    {
      name: "Udon",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=1000",
    },
    {
      name: "Sashimi",
      price: 549,
      image:
        "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1000",
    },
  ],

  Chinese: [
    {
      name: "Noodles",
      price: 229,
      image:
        "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=1000",
    },
    {
      name: "Fried Rice",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000",
    },
    {
      name: "Dumplings",
      price: 199,
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1000",
    },
    {
      name: "Spring Rolls",
      price: 169,
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1000",
    },
    {
      name: "Soup",
      price: 149,
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000",
    },
  ],

  Desserts: [
    {
      name: "Cake",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000",
    },
    {
      name: "Donuts",
      price: 129,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1000",
    },
    {
      name: "Ice Cream",
      price: 99,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000",
    },
    {
      name: "Brownie",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000",
    },
    {
      name: "Milkshake",
      price: 179,
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1000",
    },
  ],

  Coffee: [
    {
      name: "Latte",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000",
    },
    {
      name: "Cold Coffee",
      price: 189,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000",
    },
    {
      name: "Espresso",
      price: 129,
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=1000",
    },
    {
      name: "Mocha",
      price: 169,
      image:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1000",
    },
    {
      name: "Cappuccino",
      price: 159,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000",
    },
  ],

  Mexican: [
    {
      name: "Tacos",
      price: 199,
      image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1000",
    },
    {
      name: "Burrito",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1000",
    },
    {
      name: "Nachos",
      price: 179,
      image:
        "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=1000",
    },
    {
      name: "Quesadilla",
      price: 299,
      image:
        "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=1000",
    },
    {
      name: "Salsa Bowl",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=1000",
    },
  ],

  Seafood: [
    {
      name: "Grilled Salmon",
      price: 599,
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=1000",
    },
    {
      name: "Prawns",
      price: 549,
      image:
        "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=1000",
    },
    {
      name: "Fish Curry",
      price: 399,
      image:
        "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=1000",
    },
    {
      name: "Lobster",
      price: 799,
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=1000",
    },
    {
      name: "Seafood Bowl",
      price: 499,
      image:
        "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1000",
    },
  ],

  Korean: [
    {
      name: "Bibimbap",
      price: 349,
      image:
        "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1000",
    },
    {
      name: "Kimchi",
      price: 149,
      image:
        "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1000",
    },
    {
      name: "Korean Chicken",
      price: 299,
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=1000",
    },
    {
      name: "Rice Bowl",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000",
    },
    {
      name: "BBQ",
      price: 399,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1000",
    },
  ],

  Thai: [
    {
      name: "Pad Thai",
      price: 299,
      image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=1000",
    },
    {
      name: "Thai Curry",
      price: 349,
      image:
        "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1000",
    },
    {
      name: "Rice Bowl",
      price: 249,
      image:
        "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000",
    },
    {
      name: "Tom Yum",
      price: 199,
      image:
        "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1000",
    },
    {
      name: "Thai Noodles",
      price: 229,
      image:
        "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=1000",
    },
  ],
};

const genericFallback = [
  {
    name: "Burger Combo",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000",
  },

  {
    name: "Pizza",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000",
  },

  {
    name: "Chicken Bowl",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000",
  },

  {
    name: "Dessert",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000",
  },
];

export default function () {
 const params = useLocalSearchParams<any>();

 const { id, name, image, rating, delivery, cuisine } = params;

  const { dark } = useContext(CartContext);

  const { addToCart } = useContext(CartContext);

  const menu = menus[cuisine as keyof typeof menus] || genericFallback;

  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: dark ? "#09090B" : "#F8F8F8",
      }}
    >
      <ScrollView>
        <Image
          source={{
            uri: image,
          }}
          style={{
            height: 280,
          }}
          resizeMode="cover"
        />

        <View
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
            {name}
          </Text>

          <Text
            style={{
              color: "#aaa",

              marginTop: 8,
            }}
          >
            ⭐ {rating}·{delivery}·{cuisine}
          </Text>

          <Text
            style={{
              fontSize: 28,

              fontWeight: "700",

              color: dark ? "white" : "black",

              marginTop: 35,
            }}
          >
            Menu
          </Text>

          {menu.map((item: any) => (
            <View
              key={item.name}
              style={{
                backgroundColor: dark ? "#18181B" : "white",

                padding: 20,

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
                resizeMode="cover"
                style={{
                  width: 120,

                  height: 120,

                  borderRadius: 22,

                  backgroundColor: "#222",
                }}
              />

              <View
                style={{
                  marginLeft: 20,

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
                    color: "#aaa",

                    marginTop: 10,

                    fontSize: 18,
                  }}
                >
                  ₹{item.price}
                </Text>

                <TouchableOpacity
                  onPress={() => addToCart(item)}
                  style={{
                    backgroundColor: "#FF7A00",

                    padding: 14,

                    borderRadius: 16,

                    marginTop: 18,

                    width: 80,
                  }}
                >
                  <Text
                    style={{
                      textAlign: "center",

                      color: dark ? "white" : "black",

                      fontWeight: "700",
                    }}
                  >
                    Add
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
