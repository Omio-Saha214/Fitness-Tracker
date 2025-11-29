import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAC5LVD_Q_6OSjo7HXFN0cnUT9EX4eH1Y8",
  authDomain: "fitness-tracker-6dd19.firebaseapp.com",
  projectId: "fitness-tracker-6dd19",
  storageBucket: "fitness-tracker-6dd19.firebasestorage.app",
  messagingSenderId: "1024493448352",
  appId: "1:1024493448352:web:1aebc99951d36735d62dc5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);