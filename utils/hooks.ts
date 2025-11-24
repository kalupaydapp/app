/**
 * Custom React hooks for Thirdweb XPHP contract interactions
 */

import { useReadContract, useWalletBalance } from "thirdweb/react";
import { getContract } from "thirdweb";
import { base } from "thirdweb/chains";
import { thirdwebClient } from "./thirdweb-client";

const XPHP_TOKEN_ADDRESS = process.env.NEXT_PUBLIC_TOKEN_ADDRESS || "";

/**
 * Hook to get XPHP contract instance with metadata and balance
 * @param userAddress - User's wallet address
 * @returns Object with contract, metadata, balance, and loading states
 */
export const useXPHPContract = (userAddress: string | undefined) => {
  // Get contract instance
  const contract = getContract({
    client: thirdwebClient,
    address: XPHP_TOKEN_ADDRESS,
    chain: base,
  });

  // Get token metadata
  const { data: contractMetadata, isLoading: isMetadataLoading } =
    useReadContract({
      contract,
      method: "function name() returns (string)",
    });

  // Get token balance
  const { data: tokenBalance, isLoading: isTokenBalanceLoading } =
    useWalletBalance({
      client: thirdwebClient,
      address: userAddress,
      chain: base,
      tokenAddress: XPHP_TOKEN_ADDRESS,
    });

  // Get native balance
  const { data: nativeBalance, isLoading: isNativeBalanceLoading } =
    useWalletBalance({
      client: thirdwebClient,
      address: userAddress,
      chain: base,
    });

  return {
    contract,
    metadata: contractMetadata,
    tokenBalance,
    nativeBalance,
    isLoading: isMetadataLoading || isTokenBalanceLoading || isNativeBalanceLoading,
    isMetadataLoading,
    isTokenBalanceLoading,
    isNativeBalanceLoading,
  };
};

/**
 * Hook to get only the token balance for display
 * @param userAddress - User's wallet address
 * @returns Object with formatted balance and loading state
 */
export const useXPHPBalance = (userAddress: string | undefined) => {
  const { data: tokenBalance, isLoading } =
    useWalletBalance({
      client: thirdwebClient,
      address: userAddress,
      chain: base,
      tokenAddress: XPHP_TOKEN_ADDRESS,
    });

  return {
    balance: tokenBalance,
    isLoading,
  };
};

/**
 * Hook to get native ETH balance on Base
 * @returns Object with formatted balance and loading state
 */
export const useNativeBalance = () => {
  const { data: balance, isLoading } = useWalletBalance({
    client: thirdwebClient,
    address: undefined, // Will be set by caller or use useActiveAccount
    chain: base,
  });

  return {
    balance,
    isLoading,
  };
};
