/**
 * ============================================================================
 * WEB APP: e-ppt hsaas (Active App — matches Firebase Console screenshot)
 * appId: 1:601316082203:web:fbed712280b67a18b6eebe
 * ============================================================================
 * Completely separate Firebase Web App module for "e-ppt hsaas".
 * Uses a dedicated named Firebase app instance so it never mixes with
 * "ai-studio-applet-webapp" (src/lib/firebaseAiStudioApplet.ts, appId
 * 1:601316082203:web:5afdf633653842f7b6eebe).
 *
 * Connected Firestore database:
 *   - projectId: e-ppt-hsaas
 *   - databaseId: ai-studio-sistemeppthsaas-52b038c5-f4ae-446e-ab80-bb937d76aca8
 *
 * Authorized hosting domains (Firebase Auth -> Settings -> Authorized domains):
 *   - e-ppt-hsaas.web.app (Default)
 *   - e-ppt-hsaas.firebaseapp.com (Default)
 *   - e-ppt.netlify.app (Custom)
 *   - enchanting-cendol-d56056.netlify.app (Custom)
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported, Analytics } from 'firebase/analytics';
import firebaseAppletConfig from '../../firebase-applet-config.json';

export const EPPT_HSAAS_WEBAPP_NAME = 'e-ppt-hsaas';
export const EPPT_HSAAS_APP_ID = '1:601316082203:web:fbed712280b67a18b6eebe';

export const AUTHORIZED_FIREBASE_HOSTING_DOMAINS = [
  'e-ppt-hsaas.web.app',
  'e-ppt-hsaas.firebaseapp.com',
] as const;

export const AUTHORIZED_NETLIFY_DOMAINS = [
  'e-ppt.netlify.app',
  'enchanting-cendol-d56056.netlify.app',
] as const;

export const AUTHORIZED_HOSTING_DOMAINS = [
  ...AUTHORIZED_FIREBASE_HOSTING_DOMAINS,
  ...AUTHORIZED_NETLIFY_DOMAINS,
] as const;

export const epptHsaasFirebaseConfig = {
  apiKey: firebaseAppletConfig.apiKey,
  authDomain: firebaseAppletConfig.authDomain,
  projectId: firebaseAppletConfig.projectId,
  storageBucket: firebaseAppletConfig.storageBucket,
  messagingSenderId: firebaseAppletConfig.messagingSenderId,
  appId: EPPT_HSAAS_APP_ID,
  measurementId: firebaseAppletConfig.measurementId || 'G-SX3Z4P76KS',
};

const existingEpptHsaasApp = getApps().find(
  (instance) => instance.name === EPPT_HSAAS_WEBAPP_NAME
);

export const epptHsaasApp: FirebaseApp = existingEpptHsaasApp
  ? getApp(EPPT_HSAAS_WEBAPP_NAME)
  : initializeApp(epptHsaasFirebaseConfig, EPPT_HSAAS_WEBAPP_NAME);

export const epptHsaasFirestoreDatabaseId = firebaseAppletConfig.firestoreDatabaseId;

let epptHsaasDbInstance: ReturnType<typeof getFirestore>;

try {
  epptHsaasDbInstance = getFirestore(epptHsaasApp, epptHsaasFirestoreDatabaseId);
} catch {
  epptHsaasDbInstance = getFirestore(epptHsaasApp);
}

export const epptHsaasDb = epptHsaasDbInstance;
export const epptHsaasAuth = getAuth(epptHsaasApp);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  return {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: epptHsaasAuth.currentUser?.uid,
      email: epptHsaasAuth.currentUser?.email,
      emailVerified: epptHsaasAuth.currentUser?.emailVerified,
      isAnonymous: epptHsaasAuth.currentUser?.isAnonymous,
      tenantId: epptHsaasAuth.currentUser?.tenantId,
      providerInfo:
        epptHsaasAuth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
}

export function logFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  return errInfo;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = logFirestoreError(error, operationType, path);
  throw new Error(JSON.stringify(errInfo));
}

export async function testEpptHsaasConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(epptHsaasDb, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
      return false;
    }
    return false;
  }
}

if (typeof window !== 'undefined') {
  testEpptHsaasConnection().catch(() => {
    // Non-blocking startup connectivity check
  });
}

let epptHsaasAnalyticsPromise: Promise<Analytics | null> | null = null;

export function getEpptHsaasAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }
  if (!epptHsaasAnalyticsPromise) {
    epptHsaasAnalyticsPromise = isSupported()
      .then((supported) => (supported ? getAnalytics(epptHsaasApp) : null))
      .catch(() => null);
  }
  return epptHsaasAnalyticsPromise;
}
