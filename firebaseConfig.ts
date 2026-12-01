// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, setPersistence } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import React from "react";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDv4AqOMXsYvmyo1BSePYkI9iDOuMoKezw",
    authDomain: "study-task-app-4aeff.firebaseapp.com",
    projectId: "study-task-app-4aeff",
    storageBucket: "study-task-app-4aeff.firebasestorage.app",
    messagingSenderId: "550608422044",
    appId: "1:550608422044:web:89c071986c47f38e94d959",
    measurementId: "G-NC20C7BSL0"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = initializeAuth(app);
setPersistence: React