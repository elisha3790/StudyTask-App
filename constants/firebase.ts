import { initializeApp, getApp, getApps } from 'firebase/app';
// @ts-ignore - TypeScript doesn't resolve the react-native exports, but Metro does
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FirebaseConfig = {
  apiKey: "AIzaSyDv4AqOMXsYvmyo1BSePYkI9iDOuMoKezw",
  authDomain: "study-task-app-4aeff.firebaseapp.com",
  projectId: "study-task-app-4aeff",
  storageBucket: "study-task-app-4aeff.firebasestorage.app",
  messagingSenderId: "550608422044",
  appId: "1:550608422044:web:89c071986c47f38e94d959",
  measurementId: "G-NC20C7BSL0"
};

export const isFirebaseConfigured = (): boolean => {
  return Boolean(FirebaseConfig.apiKey && FirebaseConfig.authDomain);
};

// Initialize Firebase App
export const app = getApps().length > 0 ? getApp() : initializeApp(FirebaseConfig);

// Initialize Auth with AsyncStorage persistence for React Native
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
