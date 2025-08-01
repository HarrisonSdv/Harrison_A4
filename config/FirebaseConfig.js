// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
apiKey: "AIzaSyCrYh_H7PVWbnisel-diiGkpM1-CNW8Fc0",
  authDomain: "harrison-a4.firebaseapp.com",
  projectId: "harrison-a4",
  storageBucket: "harrison-a4.firebasestorage.app",
  messagingSenderId: "864770295394",
  appId: "1:864770295394:web:0854560f5421b89254733b",
  measurementId: "G-WGS05JZ9SY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const FirebaseAuth = getAuth(app);
export const FirebaseDB = getFirestore(app);
