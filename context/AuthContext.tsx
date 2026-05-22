import { createContext, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext<any>({});

export function AuthProvider({ children }: any) {
  const [user, setUser] = useState<any | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const saved = await AsyncStorage.getItem("user");

    if (saved) {
      setUser(JSON.parse(saved));
    }

    setLoading(false);
  }

  async function login() {
    const fakeUser = {
      name: "Armaan",
    };

    setUser(fakeUser);

    await AsyncStorage.setItem(
      "user",

      JSON.stringify(fakeUser),
    );
  }

  async function logout() {
    setUser(null);

    await AsyncStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider
      value={{
        user,

        loading,

        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
