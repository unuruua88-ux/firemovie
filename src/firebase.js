import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Firebase Console -> Project settings -> Your apps -> Web app -> SDK config
// Доорх "..." утгуудыг өөрийн төслийн config-оор солино уу.
const firebaseConfig = {
  apiKey: "AIzaSyDgeMZec-j_S3dXqH3R5-L5EdJGu35eZ3Q",
  authDomain: "clone-netflix-c2d0e.firebaseapp.com",
  projectId: "clone-netflix-c2d0e",
  storageBucket: "clone-netflix-c2d0e.firebasestorage.app",
  messagingSenderId: "686045804206",
  appId: "1:686045804206:web:27a705654a08c7b5489f3f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
