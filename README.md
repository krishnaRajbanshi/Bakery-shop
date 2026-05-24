# Kiran Bakery — E-Commerce Website

Modern bakery e-commerce site for **Kiran Bakery**, Nepal. Built with React, Tailwind CSS, and Firebase.

## Features

- Responsive design (mobile & desktop)
- English & Nepali language toggle
- Product categories: Cakes, Birthday Cakes, Pastries, Donuts, Cookies, Bread, Snacks, Drinks
- Add to cart & online ordering
- Product search & filters
- Customer login & signup
- Order tracking
- Cash on Delivery, Khalti & eSewa payment UI
- Customer reviews & festive offers
- Photo gallery & contact page with Google Map
- Admin dashboard (products & orders)
- WhatsApp & phone floating buttons

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Firebase Setup (Optional)

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable **Authentication** (Email/Password)
3. Copy `.env.example` to `.env` and fill in your Firebase config
4. Restart the dev server

Without Firebase, the app runs in **demo mode** using localStorage for auth, cart, products, and orders.

## Admin Access (Demo Mode)

1. Sign up with email: `admin@kiranbakery.com` and any password (min 6 chars), **or**
2. Sign up first, then use an account where email contains `admin` when using Firebase

For local demo, register `admin@kiranbakery.com` / `admin123` to access `/admin`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_*` | Firebase project credentials |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number (no +), e.g. `9779812345678` |
| `VITE_PHONE_NUMBER` | Phone with country code, e.g. `+9779812345678` |

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- React 19 + Vite
- Tailwind CSS 4
- React Router
- Firebase (Auth + Firestore ready)
- Framer Motion
- Lucide React icons

## Theme Colors

- Cream `#FFF8F0`
- Bakery Red `#C41E3A`
- White
- Soft Brown `#8B6F47`
