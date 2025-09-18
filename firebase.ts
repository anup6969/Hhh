import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, User } from "firebase/auth";
import { getFirestore, doc, setDoc, updateDoc, onSnapshot, collection, query, orderBy, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.firebasestorage.app`,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = () => {
  return signInWithPopup(auth, googleProvider);
};

export const signInWithEmail = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const signUpWithEmail = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const signInWithMobile = async (mobile: string, password: string) => {
  // For mobile authentication, we'll use email format with mobile number
  const email = `${mobile.replace(/[^0-9]/g, '')}@mobile.securechat.app`;
  return signInWithEmailAndPassword(auth, email, password);
};

export const signUpWithMobile = async (mobile: string, password: string) => {
  const email = `${mobile.replace(/[^0-9]/g, '')}@mobile.securechat.app`;
  return createUserWithEmailAndPassword(auth, email, password);
};

export const logout = () => {
  return signOut(auth);
};

export const updateUserPresence = async (userId: string, isOnline: boolean) => {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    isOnline,
    lastSeen: serverTimestamp(),
  });
};

export const subscribeToUserPresence = (userId: string, callback: (data: any) => void) => {
  const userRef = doc(db, 'users', userId);
  return onSnapshot(userRef, callback);
};

export const subscribeToMessages = (conversationId: string, callback: (messages: any[]) => void) => {
  const messagesRef = collection(db, 'conversations', conversationId, 'messages');
  const q = query(messagesRef, orderBy('createdAt', 'asc'));
  
  return onSnapshot(q, (snapshot) => {
    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(messages);
  });
};

export const sendMessage = async (conversationId: string, senderId: string, encryptedContent: string, selfDestructAt?: number) => {
  const messagesRef = collection(db, 'conversations', conversationId, 'messages');
  return addDoc(messagesRef, {
    senderId,
    encryptedContent,
    selfDestructAt: selfDestructAt ? new Date(Date.now() + selfDestructAt) : null,
    createdAt: serverTimestamp(),
    isRead: false,
  });
};

export const setTypingStatus = async (conversationId: string, userId: string, isTyping: boolean) => {
  const typingRef = doc(db, 'typing', `${conversationId}_${userId}`);
  await setDoc(typingRef, {
    conversationId,
    userId,
    isTyping,
    updatedAt: serverTimestamp(),
  });
};

export const subscribeToTypingStatus = (conversationId: string, currentUserId: string, callback: (typingUsers: string[]) => void) => {
  const typingRef = collection(db, 'typing');
  const q = query(typingRef);
  
  return onSnapshot(q, (snapshot) => {
    const typingUsers = snapshot.docs
      .map(doc => doc.data())
      .filter(data => 
        data.conversationId === conversationId && 
        data.isTyping && 
        data.userId !== currentUserId
      )
      .map(data => data.userId);
    
    callback(typingUsers);
  });
};
