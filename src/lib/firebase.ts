
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "persona-ldw95",
  appId: "1:798584847723:web:d9b3ce2286a927eb8b202e",
  storageBucket: "persona-ldw95.firebasestorage.app",
  apiKey: "AIzaSyAI-DjsK7oPHeucBaz68j8BMfatV0b_dxw",
  authDomain: "persona-ldw95.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "798584847723",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
