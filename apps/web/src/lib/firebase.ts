import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAHxJhZNae_7WJfOL_Kkh6uDD4XhpKWoHk",
  authDomain: "culturepass-875a0.firebaseapp.com",
  projectId: "culturepass-875a0",
  storageBucket: "culturepass-875a0.firebasestorage.app",
  messagingSenderId: "286789239122",
  appId: "1:286789239122:web:025757fc3ca919922d7a8b",
  measurementId: "G-ZTRBH175VS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
