
"use server";

import { suggestBio as suggestBioFlow } from "@/ai/flows/suggest-bio";
import type { SuggestBioInput } from "@/ai/flows/suggest-bio";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from '@/lib/firebase-admin';


export async function suggestBio(input: SuggestBioInput) {
  // In a real app, you might add validation, logging, or error handling here.
  const result = await suggestBioFlow(input);
  return result;
}

export async function createSession(idToken: string) {
  // Set session cookie
  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  const sessionCookie = await auth.createSessionCookie(idToken, { expiresIn });
  cookies().set("session", sessionCookie, { maxAge: expiresIn, httpOnly: true, secure: true });
}


export async function signOut() {
  const sessionCookie = cookies().get("session")?.value;
  if (sessionCookie) {
    const decodedClaims = await auth.verifySessionCookie(sessionCookie).catch(() => null);
    if (decodedClaims) {
      await auth.revokeRefreshTokens(decodedClaims.sub);
    }
  }
  cookies().delete('session');
  redirect('/login');
}
