# HealthFlow — B2B Healthcare Intelligence Platform

A production-grade B2B Healthcare UI built with React + TypeScript, featuring Firebase Authentication, Service Worker push notifications, and a comprehensive clinical dashboard.

## ✨ Features

- **🔐 Firebase Authentication** — Email/Password + Demo account
- **🔔 Service Worker Notifications** — Push alerts for critical patient events  
- **📊 Analytics Dashboard** — Recharts-powered visualizations (area, bar, pie, line charts)
- **🏥 Patient Registry** — Searchable, filterable patient list with **Grid & List view toggle**
- **👤 Patient Detail** — Full vitals, medications, allergies, care timeline
- **🌙 Dark clinical theme** — Instrument Serif + DM Sans typography

## 🚀 Quick Start

```bash
# 1. Clone and install
git clone <your-repo-url>
cd healthflow
npm install

# 2. Configure Firebase (see below)
cp .env.example .env.local
# Fill in your Firebase credentials

# 3. Start development server
npm run dev
```

## 🔥 Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication → Sign-in method → Email/Password**
4. Go to **Project Settings → General → Your apps** → Add Web App
5. Copy the config values into `.env.local`
6. Add your deployment domain to **Authentication → Settings → Authorized domains**

### Demo Account
If Firebase isn't configured, the "Demo Account" button creates a test user automatically:
- Email: `demo@healthflow.io`
- Password: `HealthFlow2024!`

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Set these environment variables in Vercel dashboard:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

### Deploy to Netlify

```bash
npm run build
# Drag the `dist/` folder to Netlify, or:
netlify deploy --prod --dir=dist
```

Add a `_redirects` file in `public/`:
```
/* /index.html 200
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.tsx          # Sidebar + topbar shell
│   ├── NotificationPanel.tsx
│   └── ProtectedRoute.tsx
├── context/
│   └── AuthContext.tsx     # Firebase auth state
├── hooks/
│   └── useNotifications.ts # Service Worker notifications
├── pages/
│   ├── Login.tsx
│   ├── Dashboard.tsx       # KPIs, ward occupancy, critical alerts
│   ├── Analytics.tsx       # Charts and metrics
│   ├── Patients.tsx        # Grid/List view with filters
│   └── PatientDetail.tsx   # Vitals, meds, timeline
├── types/index.ts
├── utils/mockData.ts
└── firebase.ts
```

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| Routing | React Router v6 |
| Auth | Firebase Authentication |
| Charts | Recharts |
| Icons | Lucide React |
| Notifications | Service Worker (via vite-plugin-pwa) |
| Deployment | Vercel / Netlify |

## 📋 Pages

| Route | Description |
|---|---|
| `/login` | Firebase email/password auth |
| `/dashboard` | KPIs, critical alerts, ward occupancy |
| `/analytics` | Charts: admissions, case mix, vitals trends |
| `/patients` | Patient registry with **Grid/List toggle** |
| `/patients/:id` | Individual patient record |
