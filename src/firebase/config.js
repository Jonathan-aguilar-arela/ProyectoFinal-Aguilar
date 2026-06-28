import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAlaBjYNVy9iMM-EcXkjAPkFpVmBBjlxkk",
  authDomain: "jaabstore-db.firebaseapp.com",
  projectId: "jaabstore-db",
  storageBucket: "jaabstore-db.firebasestorage.app",
  messagingSenderId: "303311412373",
  appId: "1:303311412373:web:dcd00d2556147e7657cf9c",
  measurementId: "G-3925HES2C0"
};

export const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);