// firebase-init.js (type="module")
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA3h_ExSbq8Mjx1nO2O7BYsYLDzX0cSVqA",
  authDomain: "cubezone-shop-0.firebaseapp.com",
  projectId: "cubezone-shop-0",
  storageBucket: "cubezone-shop-0.firebasestorage.app",
  messagingSenderId: "308879963402",
  appId: "1:308879963402:web:a73be23915848438b476f3",
  measurementId: "G-HBT0NHLT7X"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
