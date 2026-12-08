import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjGRI8NGK-bu5gQFW0nnKm4HtUnHXlr1M",
  authDomain: "my-portfolio-38cc7.firebaseapp.com",
  projectId: "my-portfolio-38cc7",
  storageBucket: "my-portfolio-38cc7.firebasestorage.app",
  messagingSenderId: "55975513523",
  appId: "1:55975513523:web:7b366908ec285add380fc6",
  measurementId: "G-5V11LDTS8F",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);