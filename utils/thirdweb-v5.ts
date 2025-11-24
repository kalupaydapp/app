/**
 * Thirdweb V5 Helper Utilities
 * Centralizes common v5 SDK functions and configurations
 */

import { thirdwebClient } from "./thirdweb-client";
import { useActiveAccount, useWalletBalance, useReadContract } from "thirdweb/react";
import { getContract } from "thirdweb";
import { base } from "thirdweb/chains";

/**
 * Helper to get user's address from active account
 */
export const useUserAddress = () => {
  const account = useActiveAccount();
  return account?.address;
};

/**
 * Helper to get contract instance in v5
 */
export const getThirdwebContract = (contractAddress: string) => {
  return getContract({
    client: thirdwebClient,
    address: contractAddress,
    chain: base,
  });
};

/**
 * Helper to get token balance in v5
 */
export const useTokenBalance = (
  tokenAddress: string,
  userAddress: string | undefined
) => {
  return useWalletBalance({
    client: thirdwebClient,
    address: userAddress,
    chain: base,
    tokenAddress,
  });
};

/**
 * Helper to get native balance in v5
 */
export const useNativeBalance = (userAddress: string | undefined) => {
  return useWalletBalance({
    client: thirdwebClient,
    address: userAddress,
    chain: base,
  });
};
