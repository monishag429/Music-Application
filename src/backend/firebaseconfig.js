import { initializeApp } from "firebase/app";

//!Authentication services from Firebase
import { getAuth } from "firebase/auth";

//!Database services from firebase
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHxysWYHIVtJqb8myrMqQrwp1p6jWXD34",
  authDomain: "music-application-17743.firebaseapp.com",
  projectId: "music-application-17743",
  storageBucket: "music-application-17743.firebasestorage.app",
  messagingSenderId: "403794439054",
  appId: "1:403794439054:web:0aa23605599b5db2bb92df"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

 export let __AUTH=getAuth(firebaseApp);
 export let __DB=getFirestore(firebaseApp);

 export default firebaseApp;