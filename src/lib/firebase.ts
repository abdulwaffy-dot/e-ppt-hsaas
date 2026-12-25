import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const firestoreDatabaseId = firebaseConfig.firestoreDatabaseId;

let dbInstance: ReturnType<typeof getFirestore>;

try {
  dbInstance = getFirestore(app, firestoreDatabaseId);
} catch {
  dbInstance = getFirestore(app);
}

export const db = dbInstance;
export const auth = getAuth(app);
