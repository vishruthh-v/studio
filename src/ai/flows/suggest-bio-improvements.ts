'use server';

/**
 * @fileOverview Bio improvements suggestion AI agent.
 *
 * - suggestBioImprovements - A function that suggests improvements to a user's profile bio.
 * - SuggestBioImprovementsInput - The input type for the suggestBioImprovements function.
 * - SuggestBioImprovementsOutput - The return type for the suggestBioImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBioImprovementsInputSchema = z.object({
  bio: z.string().describe('The current bio of the user.'),
});
export type SuggestBioImprovementsInput = z.infer<typeof SuggestBioImprovementsInputSchema>;

const SuggestBioImprovementsOutputSchema = z.object({
  suggestedBio: z.string().describe('The suggested improved bio for the user.'),
});
export type SuggestBioImprovementsOutput = z.infer<typeof SuggestBioImprovementsOutputSchema>;

export async function suggestBioImprovements(input: SuggestBioImprovementsInput): Promise<SuggestBioImprovementsOutput> {
  return suggestBioImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBioImprovementsPrompt',
  input: {schema: SuggestBioImprovementsInputSchema},
  output: {schema: SuggestBioImprovementsOutputSchema},
  prompt: `You are an expert profile bio writer. You will improve the user's bio to be more effective and engaging. Provide 3 distinct suggestions.

User's current bio: {{{bio}}}`,
});

const suggestBioImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestBioImprovementsFlow',
    inputSchema: SuggestBioImprovementsInputSchema,
    outputSchema: SuggestBioImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
