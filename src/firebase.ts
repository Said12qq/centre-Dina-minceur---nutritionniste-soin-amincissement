import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC2GfXrshbH8EHvgA9W07ywEDMznTVI9s4",
  authDomain: "dependable-complex-g07pf.firebaseapp.com",
  projectId: "dependable-complex-g07pf",
  storageBucket: "dependable-complex-g07pf.firebasestorage.app",
  messagingSenderId: "547114373895",
  appId: "1:547114373895:web:0112a1766afc05d1612ba2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with specific database ID
export const db = getFirestore(app, "ai-studio-3b532f4b-2a5e-499a-8edd-990c90842564");
