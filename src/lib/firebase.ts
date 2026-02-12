
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDaNUgrjFfNSCVZr6-EtN0ZVcsHeFmjmKU",
  authDomain: "gpets-v2.firebaseapp.com",
  databaseURL: "https://gpets-v2-default-rtdb.firebaseio.com",
  projectId: "gpets-v2",
  storageBucket: "gpets-v2.firebasestorage.app",
  messagingSenderId: "809036902645",
  appId: "1:809036902645:web:49ba59e23cd0fef60415bc"
};


const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getDatabase(app);