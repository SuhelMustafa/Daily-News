// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCy1vlEvQ24secRMZGHGJ5qZkObJsOtKqk",
  authDomain: "dragon-news-auth-5d869.firebaseapp.com",
  projectId: "dragon-news-auth-5d869",
  storageBucket: "dragon-news-auth-5d869.firebasestorage.app",
  messagingSenderId: "1097135678668",
  appId: "1:1097135678668:web:97136c60ecbe40d7878e69",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);