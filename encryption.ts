interface KeyPair {
  publicKey: CryptoKey;
  privateKey: CryptoKey;
}

interface SerializedKeyPair {
  publicKey: string;
  privateKey: string;
}

export class EncryptionService {
  private keyPair: KeyPair | null = null;

  // Generate RSA-OAEP key pair
  async generateKeyPair(): Promise<KeyPair> {
    const keyPair = await window.crypto.subtle.generateKey(
      {
        name: "RSA-OAEP",
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: "SHA-256",
      },
      true, // extractable
      ["encrypt", "decrypt"]
    );

    this.keyPair = keyPair;
    return keyPair;
  }

  // Export key pair to storage
  async exportKeyPair(keyPair: KeyPair): Promise<SerializedKeyPair> {
    const publicKeyBuffer = await window.crypto.subtle.exportKey("spki", keyPair.publicKey);
    const privateKeyBuffer = await window.crypto.subtle.exportKey("pkcs8", keyPair.privateKey);

    return {
      publicKey: this.arrayBufferToBase64(publicKeyBuffer),
      privateKey: this.arrayBufferToBase64(privateKeyBuffer),
    };
  }

  // Import key pair from storage
  async importKeyPair(serializedKeyPair: SerializedKeyPair): Promise<KeyPair> {
    const publicKeyBuffer = this.base64ToArrayBuffer(serializedKeyPair.publicKey);
    const privateKeyBuffer = this.base64ToArrayBuffer(serializedKeyPair.privateKey);

    const publicKey = await window.crypto.subtle.importKey(
      "spki",
      publicKeyBuffer,
      {
        name: "RSA-OAEP",
        hash: "SHA-256",
      },
      true,
      ["encrypt"]
    );

    const privateKey = await window.crypto.subtle.importKey(
      "pkcs8",
      privateKeyBuffer,
      {
        name: "RSA-OAEP",
        hash: "SHA-256",
      },
      true,
      ["decrypt"]
    );

    this.keyPair = { publicKey, privateKey };
    return { publicKey, privateKey };
  }

  // Import public key only
  async importPublicKey(publicKeyString: string): Promise<CryptoKey> {
    const publicKeyBuffer = this.base64ToArrayBuffer(publicKeyString);
    return await window.crypto.subtle.importKey(
      "spki",
      publicKeyBuffer,
      {
        name: "RSA-OAEP",
        hash: "SHA-256",
      },
      true,
      ["encrypt"]
    );
  }

  // Encrypt message with recipient's public key
  async encryptMessage(message: string, recipientPublicKey: CryptoKey): Promise<string> {
    const messageBuffer = new TextEncoder().encode(message);
    const encryptedBuffer = await window.crypto.subtle.encrypt(
      {
        name: "RSA-OAEP",
      },
      recipientPublicKey,
      messageBuffer
    );

    return this.arrayBufferToBase64(encryptedBuffer);
  }

  // Decrypt message with own private key
  async decryptMessage(encryptedMessage: string): Promise<string> {
    if (!this.keyPair?.privateKey) {
      throw new Error("Private key not available");
    }

    const encryptedBuffer = this.base64ToArrayBuffer(encryptedMessage);
    const decryptedBuffer = await window.crypto.subtle.decrypt(
      {
        name: "RSA-OAEP",
      },
      this.keyPair.privateKey,
      encryptedBuffer
    );

    return new TextDecoder().decode(decryptedBuffer);
  }

  // Generate symmetric key for session
  async generateSymmetricKey(): Promise<CryptoKey> {
    return await window.crypto.subtle.generateKey(
      {
        name: "AES-GCM",
        length: 256,
      },
      true,
      ["encrypt", "decrypt"]
    );
  }

  // Encrypt with symmetric key
  async encryptWithSymmetricKey(message: string, key: CryptoKey): Promise<{ encrypted: string; iv: string }> {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const messageBuffer = new TextEncoder().encode(message);
    
    const encryptedBuffer = await window.crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: iv,
      },
      key,
      messageBuffer
    );

    return {
      encrypted: this.arrayBufferToBase64(encryptedBuffer),
      iv: this.arrayBufferToBase64(iv),
    };
  }

  // Decrypt with symmetric key
  async decryptWithSymmetricKey(encryptedData: string, key: CryptoKey, iv: string): Promise<string> {
    const encryptedBuffer = this.base64ToArrayBuffer(encryptedData);
    const ivBuffer = this.base64ToArrayBuffer(iv);
    
    const decryptedBuffer = await window.crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: ivBuffer,
      },
      key,
      encryptedBuffer
    );

    return new TextDecoder().decode(decryptedBuffer);
  }

  // Utility functions
  private arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  private base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }

  // Store keys securely in localStorage with PIN-derived encryption
  async storeKeysSecurely(keyPair: SerializedKeyPair, pin: string): Promise<void> {
    const pinKey = await this.deriveKeyFromPin(pin);
    const encryptedPrivateKey = await this.encryptWithSymmetricKey(keyPair.privateKey, pinKey);
    
    localStorage.setItem('securechat_public_key', keyPair.publicKey);
    localStorage.setItem('securechat_encrypted_private_key', JSON.stringify(encryptedPrivateKey));
  }

  // Retrieve keys with PIN
  async retrieveKeysWithPin(pin: string): Promise<SerializedKeyPair | null> {
    try {
      const publicKey = localStorage.getItem('securechat_public_key');
      const encryptedPrivateKeyData = localStorage.getItem('securechat_encrypted_private_key');
      
      if (!publicKey || !encryptedPrivateKeyData) {
        return null;
      }

      const encryptedPrivateKey = JSON.parse(encryptedPrivateKeyData);
      const pinKey = await this.deriveKeyFromPin(pin);
      const privateKey = await this.decryptWithSymmetricKey(
        encryptedPrivateKey.encrypted,
        pinKey,
        encryptedPrivateKey.iv
      );

      return { publicKey, privateKey };
    } catch (error) {
      return null;
    }
  }

  // Derive key from PIN
  private async deriveKeyFromPin(pin: string): Promise<CryptoKey> {
    const pinBuffer = new TextEncoder().encode(pin);
    const salt = new TextEncoder().encode('securechat_salt_2024');
    
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      pinBuffer,
      { name: 'PBKDF2' },
      false,
      ['deriveBits', 'deriveKey']
    );

    return await window.crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: 100000,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  }
}

export const encryptionService = new EncryptionService();
