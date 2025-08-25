
'use server';

import * as admin from 'firebase-admin';

const getAuth = () => {
  const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountString) {
    console.error('FIREBASE_SERVICE_ACCOUNT environment variable is not set.');
    return null;
  }
  
  if (!admin.apps.length) {
    try {
      const serviceAccount = JSON.parse(serviceAccountString);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } catch (e) {
      console.error("Failed to parse or initialize Firebase Admin SDK:", e);
      return null;
    }
  }
  return admin.auth();
};

const getDb = () => {
  const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountString) {
    console.error('FIREBASE_SERVICE_ACCOUNT environment variable is not set.');
    return null;
  }

  if (!admin.apps.length) {
    try {
      const serviceAccount = JSON.parse(serviceAccountString);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    } catch (e) {
      console.error("Failed to parse or initialize Firebase Admin SDK:", e);
      return null;
    }
  }
  return admin.firestore();
};


export { getAuth, getDb };
