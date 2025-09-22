// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDYKVUH5nYpksq8ByRynvCqIYmMCId-teY",
  authDomain: "simple-firebase-a3856.firebaseapp.com",
  projectId: "simple-firebase-a3856",
  storageBucket: "simple-firebase-a3856.firebasestorage.app",
  messagingSenderId: "90521163419",
  appId: "1:90521163419:web:19d98bb173c05a2ad8983e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export default auth;