

import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-ai-4e0c4.firebaseapp.com",
  projectId: "interview-ai-4e0c4",
  storageBucket: "interview-ai-4e0c4.firebasestorage.app",
  messagingSenderId: "780198278485",
  appId: "1:780198278485:web:d439f36eff59a6c923abdc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth, provider}