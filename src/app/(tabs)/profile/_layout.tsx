import { Drawer } from "expo-router/drawer";

import { Ionicons } from "@expo/vector-icons";

export default function () {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,

        drawerStyle: {
          backgroundColor: "#111",

          width: 280,
        },

        drawerLabelStyle: {
          color: "white",

          fontSize: 18,
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: "Profile",

          title: "Profile",

          drawerIcon: () => <Ionicons name="person" size={22} color="white" />,
        }}
      />

      <Drawer.Screen
        name="orders"
        options={{
          drawerLabel: "My Orders",

          drawerIcon: () => <Ionicons name="receipt" size={22} color="white" />,
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          drawerLabel: "Settings",

          drawerIcon: () => (
            <Ionicons name="settings" size={22} color="white" />
          ),
        }}
      />

      <Drawer.Screen
        name="help"
        options={{
          drawerLabel: "Help",

          drawerIcon: () => (
            <Ionicons name="help-circle" size={22} color="white" />
          ),
        }}
      />
    </Drawer>
  );
}
