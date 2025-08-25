
import * as admin from 'firebase-admin';
import { applicationDefault } from 'firebase-admin/app';

const getDb = () => {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: applicationDefault(),
    });
  }
  return admin.firestore();
};

const getAuth = () => {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: applicationDefault(),
    });
  }
  return admin.auth();
};

export { getAuth, getDb };
