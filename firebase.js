// Import the functions
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
//firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBUxHf2Kd3hWdqj31fnxgkuSqdB0uu4Ysg",
  authDomain: "d-fullstack.firebaseapp.com",
  projectId: "d-fullstack",
  storageBucket: "d-fullstack.appspot.com", 
  messagingSenderId: "248151647915",
  appId: "1:248151647915:web:a41663142444ea831179ee",
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize services
export const db = getFirestore(app);
export const storage = getStorage(app);