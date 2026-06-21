import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCzcj_zx4x27NtWWacJRqxLG-hyZASdyfo",
  authDomain: "brigadeiro-market.firebaseapp.com",
  projectId: "brigadeiro-market",
  storageBucket: "brigadeiro-market.firebasestorage.app",
  messagingSenderId: "525225652120",
  appId: "1:525225652120:web:9963837419d26d9c8c45ed",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);