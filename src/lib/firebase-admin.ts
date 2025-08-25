
import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  try {
    // When deployed, this will use the application's default credentials.
    // In a local environment, you would need to set up GOOGLE_APPLICATION_CREDENTIALS.
    // https://firebase.google.com/docs/admin/setup#initialize-sdk
    admin.initializeApp();
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

const auth = admin.auth();
const db = admin.firestore();

export { auth, db };
