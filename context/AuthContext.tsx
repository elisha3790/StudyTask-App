import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { auth } from '../constants/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  userName: string;
  setUserName: (name: string) => void;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser?.displayName) {
        setUserName(firebaseUser.displayName.split(' ')[0]);
      } else if (firebaseUser?.email) {
        setUserName(firebaseUser.email.split('@')[0]);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithEmail = useCallback(async (email: string, pass: string) => {
    if (!auth) throw new Error('Firebase Auth is not initialized');
    const result = await signInWithEmailAndPassword(auth, email, pass);
    if (result.user?.displayName) {
      setUserName(result.user.displayName.split(' ')[0]);
    } else if (result.user?.email) {
      setUserName(result.user.email.split('@')[0]);
    }
  }, []);

  const signUpWithEmail = useCallback(async (email: string, pass: string) => {
    if (!auth) throw new Error('Firebase Auth is not initialized');
    const result = await createUserWithEmailAndPassword(auth, email, pass);
    if (result.user?.email) {
      setUserName(result.user.email.split('@')[0]);
    }
  }, []);

  const signInWithGoogle = useCallback(async () => {
    throw new Error('Google Sign-In is not currently configured for native React Native apps. Please use Email and Password.');
  }, []);

  const logout = useCallback(async () => {
    if (auth) await firebaseSignOut(auth);
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      userName, 
      setUserName, 
      signInWithEmail, 
      signUpWithEmail, 
      signInWithGoogle, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
