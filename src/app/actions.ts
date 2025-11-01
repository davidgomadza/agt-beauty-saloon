'use server';

import {
  walletBalanceSummary,
  type WalletBalanceSummaryInput,
} from '@/ai/flows/wallet-balance-summary';

interface ActionResult {
  summary: string;
  isSufficient: boolean;
}

export async function getWalletSummary(
  input: WalletBalanceSummaryInput
): Promise<ActionResult> {
  try {
    const result = await walletBalanceSummary(input);
    const isSufficient = input.agtBalance >= 8000;
    return {
      summary: result.summary,
      isSufficient: isSufficient,
    };
  } catch (error) {
    console.error('Error in getWalletSummary:', error);
    return {
      summary: 'An error occurred while verifying your wallet. Please try again.',
      isSufficient: false,
    };
  }
}
