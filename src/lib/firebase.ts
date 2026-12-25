/**
 * Active application Firebase exports.
 *
 * Strictly bound to WEB APP: e-ppt hsaas
 * (appId: 1:601316082203:web:fbed712280b67a18b6eebe)
 *
 * WEB APP: ai-studio-applet-webapp
 * (appId: 1:601316082203:web:5afdf633653842f7b6eebe)
 * is kept completely separate in ./firebaseAiStudioApplet.ts and is NOT
 * imported or mixed here.
 */

export {
  epptHsaasApp as app,
  epptHsaasDb as db,
  epptHsaasAuth as auth,
  epptHsaasFirestoreDatabaseId as firestoreDatabaseId,
  AUTHORIZED_FIREBASE_HOSTING_DOMAINS,
  AUTHORIZED_NETLIFY_DOMAINS,
  AUTHORIZED_HOSTING_DOMAINS,
  OperationType,
  handleFirestoreError,
  logFirestoreError,
  testEpptHsaasConnection as testConnection,
  getEpptHsaasAnalytics as getAnalyticsInstance,
} from './firebaseEpptHsaas';

export type { FirestoreErrorInfo } from './firebaseEpptHsaas';
