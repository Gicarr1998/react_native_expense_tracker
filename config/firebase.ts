// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7133PCulTjQZPDx5k0xcbgJsexIciwMY",
  authDomain: "expense-tracker-60059.firebaseapp.com",
  projectId: "expense-tracker-60059",
  storageBucket: "expense-tracker-60059.firebasestorage.app",
  messagingSenderId: "1010547042001",
  appId: "1:1010547042001:web:5b4039ef74952ee019c7f0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// db
export const firestore = getFirestore(app);
