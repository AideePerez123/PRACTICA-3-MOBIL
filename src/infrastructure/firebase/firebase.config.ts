import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB4Y0kA7ynzPq94vxk4UzyEp4FVlXf9tSA",
  authDomain: "practica-3-pwa-v2.firebaseapp.com",
  projectId: "practica-3-pwa-v2",
  storageBucket: "practica-3-pwa-v2.firebasestorage.app",
  messagingSenderId: "572958372241",
  appId: "1:572958372241:web:65cd760b897c672c4c6a30"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
