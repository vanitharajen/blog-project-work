// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
const firebaseConfig = {
  apiKey: "AIzaSyAkFGjy1eYpN5cbsLf-3HHP87OSPWxT4yA",
  authDomain: "blog-app-d2b38.firebaseapp.com",
  projectId: "blog-app-d2b38",
  storageBucket: "blog-app-d2b38.firebasestorage.app",
  messagingSenderId: "624595351473",
  appId: "1:624595351473:web:a45ce5a631c4bbc4bf2f90",
  measurementId: "G-FLJNSYDMJG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export default auth