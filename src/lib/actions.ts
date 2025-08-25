
"use server";

import { suggestBio as suggestBioFlow } from "@/ai/flows/suggest-bio";
import type { SuggestBioInput } from "@/ai/flows/suggest-bio";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as admin from 'firebase-admin';


export async function suggestBio(input: SuggestBioInput) {
  // In a real app, you might add validation, logging, or error handling here.
  const result = await suggestBioFlow(input);
  return result;
}

export async function createSession(idToken: string) {
  if (!admin.apps.length) {
    admin.initializeApp();
  }
  // Set session cookie
  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  cookies().set("session", idToken, { maxAge: expiresIn, httpOnly: true, secure: true });
}


export async function signOut() {
  cookies().delete('session');
  redirect('/login');
}
