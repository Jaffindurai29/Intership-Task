import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Replace the below config with your Firebase project credentials
const firebaseConfig = {
 apiKey: "AIzaSyB5d8Lw1CkyJA723CA5Tnt2M6yTII1URqo",
  authDomain: "login-99dfb.firebaseapp.com",
  projectId: "login-99dfb",
  storageBucket: "login-99dfb.firebasestorage.app",
  messagingSenderId: "418901057184",
  appId: "1:418901057184:web:49842da9964c14157b33c5",
  measurementId: "G-V9E4TBVWKB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
