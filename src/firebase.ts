import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCXYcBqApnD1wNDIJceLm5VP5jKbo2bDiI',
  authDomain: 'todo-app-493f8.firebaseapp.com',
  projectId: 'todo-app-493f8',
  storageBucket: 'todo-app-493f8.firebasestorage.app',
  messagingSenderId: '321413252032',
  appId: '1:321413252032:web:31f56c17b7eb86e218fe25',
  measurementId: 'G-HJVJVP480J',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
