import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyC_AEgzpQ-vwx08SxFig-Kea6WUtbQU8KE',
  authDomain: 'prestamos-laboratorio.firebaseapp.com',
  projectId: 'prestamos-laboratorio',
  storageBucket: 'prestamos-laboratorio.firebasestorage.app',
  messagingSenderId: '988241887189',
  appId: '1:988241887189:web:3a293818cb5678a8dac75c'
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

