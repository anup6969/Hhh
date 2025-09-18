import { useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, signInWithGoogle, signInWithEmail, signUpWithEmail, signInWithMobile, signUpWithMobile, logout } from '@/lib/firebase';
import { apiRequest } from '@/lib/queryClient';
import { encryptionService } from '@/lib/encryption';
import * as bcrypt from 'bcryptjs';

interface AuthState {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  isPinVerified: boolean;
  hasPin: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    loading: true,
    isAuthenticated: false,
    isPinVerified: false,
    hasPin: false,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Check if user exists in our database
        try {
          const response = await fetch(`/api/users/${user.uid}`);
          const userData = await response.json();
          
          setAuthState({
            user,
            loading: false,
            isAuthenticated: true,
            isPinVerified: false,
            hasPin: !!userData.pinHash,
          });
        } catch (error) {
          // User doesn't exist in database, needs to complete setup
          setAuthState({
            user,
            loading: false,
            isAuthenticated: true,
            isPinVerified: false,
            hasPin: false,
          });
        }
      } else {
        setAuthState({
          user: null,
          loading: false,
          isAuthenticated: false,
          isPinVerified: false,
          hasPin: false,
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      return result.user;
    } catch (error) {
      throw error;
    }
  };

  const handleEmailSignIn = async (email: string, password: string) => {
    try {
      const result = await signInWithEmail(email, password);
      return result.user;
    } catch (error) {
      throw error;
    }
  };

  const handleEmailSignUp = async (email: string, password: string) => {
    try {
      const result = await signUpWithEmail(email, password);
      return result.user;
    } catch (error) {
      throw error;
    }
  };

  const handleMobileSignIn = async (mobile: string, password: string) => {
    try {
      const result = await signInWithMobile(mobile, password);
      return result.user;
    } catch (error) {
      throw error;
    }
  };

  const handleMobileSignUp = async (mobile: string, password: string) => {
    try {
      const result = await signUpWithMobile(mobile, password);
      return result.user;
    } catch (error) {
      throw error;
    }
  };

  const setupPin = async (pin: string) => {
    if (!authState.user) throw new Error('No authenticated user');

    try {
      // Generate encryption key pair
      const keyPair = await encryptionService.generateKeyPair();
      const serializedKeyPair = await encryptionService.exportKeyPair(keyPair);
      
      // Store keys securely with PIN
      await encryptionService.storeKeysSecurely(serializedKeyPair, pin);
      
      // Hash PIN for server storage
      const pinHash = await bcrypt.hash(pin, 12);
      
      // Create user in database
      const userData = {
        firebaseUid: authState.user.uid,
        email: authState.user.email || '',
        displayName: authState.user.displayName || '',
        pinHash,
        publicKey: serializedKeyPair.publicKey,
      };

      await apiRequest('POST', '/api/users', userData);
      
      setAuthState(prev => ({
        ...prev,
        hasPin: true,
        isPinVerified: true,
      }));
    } catch (error) {
      throw error;
    }
  };

  const verifyPin = async (pin: string) => {
    if (!authState.user) throw new Error('No authenticated user');

    try {
      // Try to retrieve keys with PIN
      const keyPair = await encryptionService.retrieveKeysWithPin(pin);
      
      if (!keyPair) {
        throw new Error('Invalid PIN');
      }

      // Import the key pair
      await encryptionService.importKeyPair(keyPair);
      
      setAuthState(prev => ({
        ...prev,
        isPinVerified: true,
      }));

      return true;
    } catch (error) {
      throw new Error('Invalid PIN');
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('securechat_public_key');
      localStorage.removeItem('securechat_encrypted_private_key');
      
      setAuthState({
        user: null,
        loading: false,
        isAuthenticated: false,
        isPinVerified: false,
        hasPin: false,
      });
    } catch (error) {
      throw error;
    }
  };

  return {
    ...authState,
    signInWithGoogle: handleGoogleSignIn,
    signInWithEmail: handleEmailSignIn,
    signUpWithEmail: handleEmailSignUp,
    signInWithMobile: handleMobileSignIn,
    signUpWithMobile: handleMobileSignUp,
    setupPin,
    verifyPin,
    logout: handleLogout,
  };
};
