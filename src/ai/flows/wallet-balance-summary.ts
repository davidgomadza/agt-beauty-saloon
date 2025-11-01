'use server';

/**
 * @fileOverview A flow to summarize the wallet balance of a user using AI.
 *
 * - walletBalanceSummary - A function that handles the wallet balance summary process.
 * - WalletBalanceSummaryInput - The input type for the walletBalanceSummary function.
 * - WalletBalanceSummaryOutput - The return type for the walletBalanceSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WalletBalanceSummaryInputSchema = z.object({
  walletAddress: z.string().describe('The address of the wallet to summarize.'),
  agtBalance: z.number().describe('The balance of AGT tokens in the wallet.'),
});
export type WalletBalanceSummaryInput = z.infer<typeof WalletBalanceSummaryInputSchema>;

const WalletBalanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the wallet balance, including whether the user has sufficient AGT tokens for the rejuvenation process.'),
});
export type WalletBalanceSummaryOutput = z.infer<typeof WalletBalanceSummaryOutputSchema>;

export async function walletBalanceSummary(input: WalletBalanceSummaryInput): Promise<WalletBalanceSummaryOutput> {
  return walletBalanceSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'walletBalanceSummaryPrompt',
  input: {schema: WalletBalanceSummaryInputSchema},
  output: {schema: WalletBalanceSummaryOutputSchema},
  prompt: `You are an AI assistant that summarizes the wallet balance of a user.\n\n  Wallet Address: {{{walletAddress}}}\n  AGT Balance: {{{agtBalance}}}\n\n  Provide a summary of the wallet balance, and indicate whether the user has at least 8000 AGT tokens to start the rejuvenation process.\n  `,
});

const walletBalanceSummaryFlow = ai.defineFlow(
  {
    name: 'walletBalanceSummaryFlow',
    inputSchema: WalletBalanceSummaryInputSchema,
    outputSchema: WalletBalanceSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
