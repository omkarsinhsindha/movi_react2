
import { initializeApp } from "firebase/app";


import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyD2lE0tKJViDMbk7oaQoVizQAdnr6z7dyc",
  authDomain: "movie-52b0b.firebaseapp.com",
  projectId: "movie-52b0b",
  storageBucket: "movie-52b0b.firebasestorage.app",
  messagingSenderId: "552695753039",
  appId: "1:552695753039:web:ddb122d46b7d0b388b7d3a"
};


const app = initializeApp(firebaseConfig);


export const db = getDatabase(app);