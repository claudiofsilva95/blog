
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyBuNsUOUJuV4KmzjF-7G2AJOVSSt-hLSf8",
  authDomain: "blog-conversa-mundi.firebaseapp.com",
  projectId: "blog-conversa-mundi",
  storageBucket: "blog-conversa-mundi.firebasestorage.app",
  messagingSenderId: "409056260285",
  appId: "1:409056260285:web:f03636fc19665ae17cc7d4",
  measurementId: "G-FX2CT6HEVN"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const storage = getStorage(firebaseApp);
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

export { db, storage, auth };
