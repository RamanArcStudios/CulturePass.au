import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // ← PASTE YOUR FULL CONFIG FROM FIREBASE CONSOLE HERE (Project Settings → Your apps → Web)
  apiKey: "YOUR_API_KEY",
  authDomain: "culturepass-sydney.firebaseapp.com",
  projectId: "culturepass-sydney",
  storageBucket: "culturepass-sydney.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
