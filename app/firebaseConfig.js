// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// These keys are taken directly from your Image 1
const firebaseConfig = {
  apiKey: "AIzaSyDEzqX-RcQzZoMf1VwQSAmzGaKW52KrzdA",
  authDomain: "truthlens-2c6fa.firebaseapp.com",
  projectId: "truthlens-2c6fa",
  storageBucket: "truthlens-2c6fa.firebasestorage.app",
  messagingSenderId: "164925373798",
  appId: "1:164925373798:web:f1e1dd9f9b7fbb11ca7",
  measurementId: "G-3SZ1RNXZVK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication (Required for Google Login)
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };