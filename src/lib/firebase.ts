import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase configuration for project jbroadlines
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCjJMRjC6l8c8X5wIJFwfLGtYcuv1JbGBM",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "jb-roadlines.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "jb-roadlines",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "jb-roadlines.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "901466261457",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:901466261457:web:0e36b2859fecfc346802f0",
};

// Initialize Firebase app safely
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Cloud Firestore instance
export const db = getFirestore(app);
