# SavourySpace | Premium Indian Culinary Experience

SavourySpace is a modern, high-end Indian restaurant web application designed to provide a seamless food discovery and ordering experience. Inspired by the best-in-class UX of platforms like Zomato, it features a robust location picker, interactive menus, and immersive storytelling.

## 🚀 Live Demo
**[Deployed on Vercel](https://savouryspace.vercel.app)** *(Replace with your actual URL)*

---

## ✨ Features

- **📍 Zomato-style Location Picker:** Real-time GPS detection, OpenStreetMap search, and manual pin-drop capabilities via Leaflet.
- **🥘 Interactive Menu:** Browse categories like Starters, Main Course, and Desserts with smooth animations and filtering.
- **📱 Responsive Design:** A "Premium-first" approach using Tailwind CSS 4, optimized for everything from mobile phones to high-res monitors.
- **🛒 Persistent Cart:** A seamless checkout flow with a cart that stays with you as you explore different outlets.
- **✨ Immersive Story Pages:** Discover the soul of Indian cuisine through high-quality visual stories and outlet details.
- **⚡ Real-time Data:** Powered by Firebase Firestore for live menu and outlet updates.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Database:** [Firebase Firestore](https://firebase.google.com/products/firestore)
- **Maps:** [Leaflet](https://leafletjs.com/) with [React Leaflet](https://react-leaflet.js.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/GuptaYash404/SavourySpace.git
cd SavourySpace
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_project.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_project.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="your_measurement_id"
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

### 5. Seed the Database
To populate your Firestore with the initial Indian theme data, visit the following route once the server is running:
`http://localhost:3000/api/seed`

---

## 🚢 Deployment (Vercel)

1. Connect your GitHub repository to [Vercel](https://vercel.com).
2. Add the environment variables from your `.env.local` to the Vercel project settings.
3. Deploy and visit `/api/seed` on your production URL to initialize data.

---

## 📄 License
This project is licensed under the MIT License.
