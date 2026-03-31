import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "your_api_key",
  authDomain: "movie-c1dd8.firebaseapp.com",
  projectId: "movie-c1dd8",
  storageBucket: "movie-c1dd8.appspot.com",
  messagingSenderId: "764950517297",
  appId: "1:764950517297:web:4a700129c0746e69072710",
  databaseURL: "https://movie-c1dd8-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database
const db = getDatabase(app);

// Export database
export { db };