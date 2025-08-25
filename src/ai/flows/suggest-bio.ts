'use server';

/**
 * @fileOverview Bio suggestion AI agent.
 *
 * - suggestBio - A function that suggests improvements to a user's profile bio.
 * - SuggestBioInput - The input type for the suggestBio function.
 * - SuggestBioOutput - The return type for the suggestBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBioInputSchema = z.object({
  bio: z.string().describe('The current bio of the user.'),
});
export type SuggestBioInput = z.infer<typeof SuggestBioInputSchema>;

const SuggestBioOutputSchema = z.object({
  suggestedBio: z.string().describe('The suggested improved bio for the user.'),
});
export type SuggestBioOutput = z.infer<typeof SuggestBioOutputSchema>;

export async function suggestBio(input: SuggestBioInput): Promise<SuggestBioOutput> {
  return suggestBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBioPrompt',
  input: {schema: SuggestBioInputSchema},
  output: {schema: SuggestBioOutputSchema},
  prompt: `You are an expert profile bio writer. You will improve the user's bio to be more effective and engaging.

User's current bio: {{{bio}}}`,
});

const suggestBioFlow = ai.defineFlow(
  {
    name: 'suggestBioFlow',
    inputSchema: SuggestBioInputSchema,
    outputSchema: SuggestBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
