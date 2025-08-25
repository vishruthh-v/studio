
"use server";

import { suggestBio as suggestBioFlow } from "@/ai/flows/suggest-bio";
import type { SuggestBioInput } from "@/ai/flows/suggest-bio";

export async function suggestBio(input: SuggestBioInput) {
  // In a real app, you might add validation, logging, or error handling here.
  const result = await suggestBioFlow(input);
  return result;
}
