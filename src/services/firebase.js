import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA_0rsGPxp1cYIju7jz2RQ7WN-mEsYSknM",
  authDomain: "activity-logger-10yr.firebaseapp.com",
  projectId: "activity-logger-10yr",
  storageBucket: "activity-logger-10yr.firebasestorage.app",
  messagingSenderId: "231400730141",
  appId: "1:231400730141:web:dad74e2aa0e15dc4f760f4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
