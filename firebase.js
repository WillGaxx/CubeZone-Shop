// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3h_ExSbq8Mjx1nO2O7BYsYLDzX0cSVqA",
  authDomain: "cubezone-shop-0.firebaseapp.com",
  projectId: "cubezone-shop-0",
  storageBucket: "cubezone-shop-0.firebasestorage.app",
  messagingSenderId: "308879963402",
  appId: "1:308879963402:web:a73be23915848438b476f3",
  measurementId: "G-HBT0NHLT7X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);