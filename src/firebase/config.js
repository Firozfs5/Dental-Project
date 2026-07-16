import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  // TODO: Add your Firebase configuration object here
  apiKey: "AIzaSyC_L4hmI_I8lF8t2aQYpVqi5U9L1VdxYkc",
  authDomain: "dental-clinic-c76c6.firebaseapp.com",
  projectId: "dental-clinic-c76c6",
  storageBucket: "dental-clinic-c76c6.firebasestorage.app",
  messagingSenderId: "77548667355",
  appId: "1:77548667355:web:2fd2fc954432d450d7a7fe",
  measurementId: "G-N95G0RY9PQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export instances (uncomment when configured)
export const auth = getAuth(app);
export const db = getFirestore(app);
// export const storage = getStorage(app);

export default app;
