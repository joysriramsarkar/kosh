// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "kosh-mujxr",
  "appId": "1:881725265899:web:41b1ae472a495a48516bae",
  "storageBucket": "kosh-mujxr.firebasestorage.app",
  "apiKey": "AIzaSyAi-hU2zV1e30-SyTUoWnPEncCMlfszSGA",
  "authDomain": "kosh-mujxr.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "881725265899"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
