import { createThirdwebClient } from "thirdweb";

let thirdwebClientInstance: ReturnType<typeof createThirdwebClient> | null = null;

export function getThirdwebClient() {
  if (!thirdwebClientInstance) {
    // Use the NEXT_PUBLIC_ prefix to ensure it's available in the browser
    const apiKey = typeof window !== "undefined" 
      ? process.env.NEXT_PUBLIC_THIRDWEB_API_KEY
      : process.env.NEXT_PUBLIC_THIRDWEB_API_KEY;
    
    if (!apiKey) {
      console.warn("NEXT_PUBLIC_THIRDWEB_API_KEY environment variable is not set. Using placeholder.");
      // Create a client with a placeholder to prevent errors during SSR
      thirdwebClientInstance = createThirdwebClient({
        clientId: "placeholder",
      });
    } else {
      thirdwebClientInstance = createThirdwebClient({
        clientId: apiKey,
      });
    }
  }

  return thirdwebClientInstance;
}

// For backward compatibility - only initialize on client side
export const thirdwebClient = typeof window !== "undefined"
  ? getThirdwebClient()
  : null;
