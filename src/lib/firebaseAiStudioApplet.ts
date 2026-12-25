/**
 * ============================================================================
 * WEB APP (TOP): ai-studio-applet-webapp
 * appId: 1:601316082203:web:fbed712280b67a18b6eebe
 * ============================================================================
 * Completely separate Firebase Web App module for "ai-studio-applet-webapp".
 * Uses a dedicated named Firebase app instance so it never mixes with
 * "e-ppt hsaas" (src/lib/firebaseEpptHsaas.ts).
 */

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAnalytics, isSupported, Analytics } from 'firebase/analytics';

export const AI_STUDIO_APPLET_WEBAPP_NAME = 'ai-studio-applet-webapp';

export const aiStudioAppletFirebaseConfig = {
  apiKey: 'AIzaSyAlo_mkXx8gp-7B9UrlLIb0KnL3pokgzyk',
  authDomain: 'e-ppt-hsaas.firebaseapp.com',
  projectId: 'e-ppt-hsaas',
  storageBucket: 'e-ppt-hsaas.firebasestorage.app',
  messagingSenderId: '601316082203',
  appId: '1:601316082203:web:fbed712280b67a18b6eebe',
  measurementId: 'G-SX3Z4P76KS',
};

const existingAiStudioAppletApp = getApps().find(
  (instance) => instance.name === AI_STUDIO_APPLET_WEBAPP_NAME
);

export const aiStudioAppletApp: FirebaseApp = existingAiStudioAppletApp
  ? getApp(AI_STUDIO_APPLET_WEBAPP_NAME)
  : initializeApp(aiStudioAppletFirebaseConfig, AI_STUDIO_APPLET_WEBAPP_NAME);

let aiStudioAppletAnalyticsPromise: Promise<Analytics | null> | null = null;

export function getAiStudioAppletAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }
  if (!aiStudioAppletAnalyticsPromise) {
    aiStudioAppletAnalyticsPromise = isSupported()
      .then((supported) => (supported ? getAnalytics(aiStudioAppletApp) : null))
      .catch(() => null);
  }
  return aiStudioAppletAnalyticsPromise;
}
