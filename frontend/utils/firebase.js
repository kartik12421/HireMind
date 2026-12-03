import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "hiremind-7961b.firebaseapp.com",
  projectId: "hiremind-7961b",
  storageBucket: "hiremind-7961b.firebasestorage.app",
  messagingSenderId: "479963213950",
  appId: "1:479963213950:web:d98a8c53cb4bff7e4c682f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };
