'use server';

/**
 * @fileOverview This file implements the hashtag suggestion flow using Genkit.
 *
 * - suggestHashtags - A function that takes post text as input and returns a list of suggested hashtags.
 * - SuggestHashtagsInput - The input type for the suggestHashtags function.
 * - SuggestHashtagsOutput - The return type for the suggestHashtags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHashtagsInputSchema = z.object({
  postText: z.string().describe('The text content of the post for which hashtags are to be suggested.'),
});
export type SuggestHashtagsInput = z.infer<typeof SuggestHashtagsInputSchema>;

const SuggestHashtagsOutputSchema = z.object({
  hashtags: z.array(z.string()).describe('An array of suggested hashtags related to the post content.'),
});
export type SuggestHashtagsOutput = z.infer<typeof SuggestHashtagsOutputSchema>;

export async function suggestHashtags(input: SuggestHashtagsInput): Promise<SuggestHashtagsOutput> {
  return suggestHashtagsFlow(input);
}

const suggestHashtagsPrompt = ai.definePrompt({
  name: 'suggestHashtagsPrompt',
  input: {schema: SuggestHashtagsInputSchema},
  output: {schema: SuggestHashtagsOutputSchema},
  prompt: `You are a social media expert. Given the following post text, suggest relevant hashtags to increase visibility and engagement.

Post Text: {{{postText}}}

Consider the content and suggest hashtags that are popular, relevant, and can help the post reach a wider audience.  Return no more than 5 hashtags.

Output the hashtags as a JSON array of strings.
`, 
});

const suggestHashtagsFlow = ai.defineFlow(
  {
    name: 'suggestHashtagsFlow',
    inputSchema: SuggestHashtagsInputSchema,
    outputSchema: SuggestHashtagsOutputSchema,
  },
  async input => {
    const {output} = await suggestHashtagsPrompt(input);
    return output!;
  }
);
