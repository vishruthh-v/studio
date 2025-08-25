
"use server";

import { suggestBio as suggestBioFlow } from "@/ai/flows/suggest-bio";
import type { SuggestBioInput } from "@/ai/flows/suggest-bio";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from '@/lib/firebase-admin';


export async function suggestBio(input: SuggestBioInput) {
  // In a real app, you might add validation, logging, or error handling here.
  const result = await suggestBioFlow(input);
  return result;
}

export async function createSession(idToken: string) {
  const auth = getAuth();
  if (!auth) {
    throw new Error("Firebase Admin SDK not initialized. Check server configuration.");
  }
  // Set session cookie
  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
  cookies().set("session", sessionCookie, { maxAge: expiresIn, httpOnly: true, secure: true });
}


export async function signOut() {
  const auth = getAuth();
  const sessionCookie = cookies().get("session")?.value;
  if (sessionCookie && auth) {
    try {
      const decodedClaims = await auth.verifySessionCookie(sessionCookie);
      if (decodedClaims) {
        await auth.revokeRefreshTokens(decodedClaims.sub);
      }
    } catch (error) {
      // Session cookie is invalid. No need to revoke tokens.
      console.log("Could not revoke session cookie", error)
    }
  }
  cookies().delete('session');
  redirect('/login');
}
