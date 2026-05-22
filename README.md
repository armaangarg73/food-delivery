# 🍔 Foodly — Food Delivery App

A modern food delivery mobile application built with **React Native + Expo Router**, featuring authentication, cart management, order tracking, persistent storage, profile management, theme switching, and deep linking.

---

## 🚀 Features

### Authentication
- Login screen
- Persistent login state

https://github.com/user-attachments/assets/8f720f90-a0a5-4073-9ee4-8c100364e3f7


- Logout functionality

### Navigation
- Expo Router navigation
- Bottom tabs
- Nested routes
- Dynamic restaurant pages
- Deep linking support

### Cart
- Add to cart
- Remove item
- Clear cart
- Checkout
- Cart persistence

### Orders
- Real order history
- Order tracking:
  - Preparing
  - Out for delivery
  - Delivered
- Order badge count

### Profile
- My Orders
- Help & Support form
- Settings
- Theme preferences

### Settings
- Dark mode
- Light mode
- Notifications toggle
- Biometric toggle
- Location toggle

### Persistence
Using:

- AsyncStorage

Stores:

- Orders
- Settings
- Theme
- Help tickets

### UI Features
- Empty states
- Success messages
- Premium cards
- Dark/light theme

---

# 🛠 Tech Stack

Frontend:

- React Native
- Expo
- Expo Router
- Context API

Storage:

- AsyncStorage

Navigation:

- Expo Router

---

# 📦 Installation

Clone:

```bash
git clone https://github.com/armaangarg73/food-delivery

Install:

npm install

Run:

npx expo start

Deep Linking

Supported:

fooddeliveryapp://restaurant/1

Opens:

Restaurant page

src/

app/
├── (tabs)
│   ├── home.tsx
│   ├── cart.tsx
│   ├── orders.tsx
│   ├── profile/
│   │      ├── index.tsx
│   │      ├── settings.tsx
│   │      ├── help.tsx
│   │      └── my-orders.tsx
│   └── search.tsx
│
├── restaurant/
│       └── [id].tsx
│
├── login.tsx
└── _layout.tsx


context/
├── AuthContext.tsx
└── CartContext.tsx


assets/
├── images/
└── icons/
