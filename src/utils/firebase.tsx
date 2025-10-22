// src/utils/firebase.tsx
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDVUKTS6BypA0Lopkr4FwHBzgqXEHjf-pU",
  authDomain: "sk-management-system-project.firebaseapp.com",
  projectId: "sk-management-system-project",
  storageBucket: "sk-management-system-project.appspot.com",
  messagingSenderId: "338656971984",
  appId: "1:338656971984:web:1c92259d15fe180d4422d5",
  measurementId: "G-9QMRN88WFS",
};

// Check if Firebase is already initialized
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export the instances
export const auth = getAuth(app);
export const db = getFirestore(app);  
export const storage = getStorage(app);
