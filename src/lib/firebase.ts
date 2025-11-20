// src/lib/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// import { getAnalytics } from 'firebase/analytics';   // <- remove

const firebaseConfig = {
  apiKey: "AIzaSyCHosjQlDAq-3cywAdV9o_1vBMurn0yfnU",
  authDomain: "breedrecognitionapp.firebaseapp.com",
  projectId: "breedrecognitionapp",
  storageBucket: "breedrecognitionapp.firebasestorage.app",
  messagingSenderId: "303569238323",
  appId: "1:303569238323:web:927bd00fa262303837e646",
  measurementId: "G-C1Q275FWEV"
};

const app = initializeApp(firebaseConfig);
// getAnalytics(app);   // <- keep commented until everything else works
export const auth = getAuth(app);
export const db   = getFirestore(app);