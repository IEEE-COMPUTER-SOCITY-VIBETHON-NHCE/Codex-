// Firebase configuration
// Replace the placeholders below with your Firebase project config
// You can get this from Firebase Console > Project Settings > General > Your apps

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Replace with your Firebase config
// Go to Firebase Console -> Project Settings -> Your apps -> Web app -> Firebase SDK snippet
const firebaseConfig = {
    apiKey: "AIzaSyCqD8vZ__jBy5h65u49bGvON5HbMPkY-VM",
  authDomain: "vibethone.firebaseapp.com",
  projectId: "vibethone",
  storageBucket: "vibethone.firebasestorage.app",
  messagingSenderId: "325783265372",
  appId: "1:325783265372:web:9c3d8369b0fad96c18c699",
  measurementId: "G-NH25459922"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and export
export const auth = getAuth(app);

export default app;

