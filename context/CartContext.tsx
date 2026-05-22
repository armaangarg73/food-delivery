import { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const CartContext = createContext<any>({});

export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState("dark");

  const [settings, setSettings] = useState({
    notifications: true,
    biometric: false,
    location: true,
  });

  const dark = theme === "dark";

  useEffect(() => {
    load();
  }, []);

  async function load() {
   
    const saved = await AsyncStorage.getItem("app");

    if (saved) {
      const parsed = JSON.parse(saved);

      setOrders(parsed.orders || []);
      setTickets(parsed.tickets || []);
      setTheme(parsed.theme || "dark");

      setSettings(
        parsed.settings || {
          notifications: true,
          biometric: false,
          location: true,
        },
      );
    }
  }

  async function persist(data: any) {
    await AsyncStorage.setItem("app", JSON.stringify(data));
  }

  function addToCart(item: any) {
    setCart((prev) => [...prev, item]);

    setMessage(`${item.name} added`);

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 2000);
  }

  function removeFromCart(index: number) {
    setCart((prev) =>
      prev.filter(
        (
          _,

          i,
        ) => i !== index,
      ),
    );
  }

  function clearCart() {
    setCart([]);
  }

  function checkout() {
    if (cart.length === 0) return;

    const newOrders = cart.map((item) => ({
      ...item,
      status: "Preparing",
      createdAt: Date.now() + Math.random(),
    }));

    const updatedOrders = [...newOrders, ...orders];

    setOrders(updatedOrders);

    persist({
      orders: updatedOrders,
      tickets,
      theme,
      settings,
    });

    setCart([]);

    setMessage("Order placed 🎉");

    setSuccess(true);

    newOrders.forEach((order) => {
      setTimeout(() => {
        setOrders((prev) => {
          const updated = prev.map((o) =>
            o.createdAt === order.createdAt
              ? {
                  ...o,
                  status: "Out for delivery",
                }
              : o,
          );

          persist({
            orders: updated,
            tickets,
            theme,
            settings,
          });

          return updated;
        });
      }, 2000);

      setTimeout(() => {
        setOrders((prev) => {
          const updated = prev.map((o) =>
            o.createdAt === order.createdAt
              ? {
                  ...o,
                  status: "Delivered",
                }
              : o,
          );

          persist({
            orders: updated,
            tickets,
            theme,
            settings,
          });

          return updated;
        });
      }, 5000);
    });

    setTimeout(() => {
      setSuccess(false);
    }, 2000);
  }

  async function updateTheme(value: any) {
    setTheme(value);

    await persist({
      orders,
      tickets,
      settings,
      theme: value,
    });
  }

  async function updateSettings(newSettings: any) {
    setSettings(newSettings);

    await persist({
      orders,
      tickets,
      theme,
      settings: newSettings,
    });
  }

  function submitTicket(ticket: any) {
    const updated = [ticket, ...tickets];

    setTickets(updated);

    persist({
      orders,
      theme,
      settings,
      tickets: updated,
    });
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        tickets,
        theme,
        dark,
        settings,
        success,
        message,
        addToCart,
        checkout,
        submitTicket,
        updateTheme,
        updateSettings,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
