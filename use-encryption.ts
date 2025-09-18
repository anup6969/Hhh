import { useState, useCallback } from 'react';
import { encryptionService } from '@/lib/encryption';

export const useEncryption = () => {
  const [isInitialized, setIsInitialized] = useState(false);

  const initializeEncryption = useCallback(async (pin: string) => {
    try {
      const keyPair = await encryptionService.retrieveKeysWithPin(pin);
      if (keyPair) {
        await encryptionService.importKeyPair(keyPair);
        setIsInitialized(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to initialize encryption:', error);
      return false;
    }
  }, []);

  const encryptMessage = useCallback(async (message: string, recipientPublicKey: string) => {
    try {
      const publicKey = await encryptionService.importPublicKey(recipientPublicKey);
      return await encryptionService.encryptMessage(message, publicKey);
    } catch (error) {
      console.error('Failed to encrypt message:', error);
      throw error;
    }
  }, []);

  const decryptMessage = useCallback(async (encryptedMessage: string) => {
    try {
      return await encryptionService.decryptMessage(encryptedMessage);
    } catch (error) {
      console.error('Failed to decrypt message:', error);
      throw error;
    }
  }, []);

  const generateKeyPair = useCallback(async () => {
    try {
      return await encryptionService.generateKeyPair();
    } catch (error) {
      console.error('Failed to generate key pair:', error);
      throw error;
    }
  }, []);

  return {
    isInitialized,
    initializeEncryption,
    encryptMessage,
    decryptMessage,
    generateKeyPair,
  };
};
