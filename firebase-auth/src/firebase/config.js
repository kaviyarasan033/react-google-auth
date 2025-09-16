import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBG26Hp3vpDLj1o5U4R_At9MVy9s0FuQZ8",
  authDomain: "auth-dcabf.firebaseapp.com",
  projectId: "auth-dcabf",
  storageBucket: "auth-dcabf.firebasestorage.app",
  messagingSenderId: "578375496203",
  appId: "1:578375496203:web:0d5e2dd99876e06a9e4d0e",
  measurementId: "G-KCSRQKYC0S"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();