// firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

// Your Firebase Config
const firebaseConfig = {  
  apiKey: "AIzaSyDvFeOY_Q0akufO9_8m-SlRvRQayOikCxE",
  authDomain: "chat-app-2c291.firebaseapp.com",
  projectId: "chat-app-2c291",
  storageBucket: "chat-app-2c291.appspot.com",
  messagingSenderId: "63752150275",
  appId: "1:63752150275:web:5994a570ad2790f198dd36"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);       // ✅ Firestore initialized
const functions = getFunctions(app); // ✅ Cloud Functions

// Export everything
export {
  auth,
  db,
  functions, // ✅ Make sure functions is exported
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};
