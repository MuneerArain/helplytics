import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, getDoc, doc, setDoc, updateDoc, query, where, orderBy, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyACwdGxum5ImGsXaQLMAon8dpEfNGhdHPw",
  authDomain: "helplytics-ai-57116.firebaseapp.com",
  projectId: "helplytics-ai-57116",
  storageBucket: "helplytics-ai-57116.firebasestorage.app",
  messagingSenderId: "1067945370877",
  appId: "1:1067945370877:web:808587efe3aba9a2cf4a94"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export {
  collection, addDoc, getDocs, getDoc, doc, setDoc, updateDoc,
  query, where, orderBy, onSnapshot, serverTimestamp,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged
};
