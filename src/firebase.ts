// src/firebase.ts
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

// ⚠️  Replace with your own Firebase project config from:
//     https://console.firebase.google.com → Project Settings → Web App
//
//     Steps:
//     1. Create a Firebase project
//     2. Enable Authentication → Sign-in method → Email/Password
//     3. Register a Web App and copy the config below
//     4. Add your domain to Authorized Domains in Authentication settings
//
//     For the demo, we use a public demo project. Replace for production.

const firebaseConfig = {
  apiKey: "AIzaSyB_gns5GN61aR2qh4qiZ7t7aEsm7ePk9Mc",
  authDomain: "healthflow-d434d.firebaseapp.com",
  projectId: "healthflow-d434d",
  storageBucket: "healthflow-d434d.firebasestorage.app",
  messagingSenderId: "452619747761",
  appId: "1:452619747761:web:9d3ec700509bf68c8fbd90",
  measurementId: "G-HD0T4NXP6S"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export default app
