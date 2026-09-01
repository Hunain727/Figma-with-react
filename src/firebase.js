import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  onAuthStateChanged 
} from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCw-ZiiVT2VBxUj46FGnbShctzdFK4AKfo",
  authDomain: "video-dashboard-4aa92.firebaseapp.com",
  projectId: "video-dashboard-4aa92",
  storageBucket: "video-dashboard-4aa92.firebasestorage.app",
  messagingSenderId: "955871540348",
  appId: "1:955871540348:web:41a6a902f1594cd1cbc5f9",
  measurementId: "G-GNBQBHX55C"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged };