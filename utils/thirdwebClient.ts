import { createThirdwebClient } from "thirdweb";

/**
 * Thirdweb Client Configuration
 * This client is used for all thirdweb SDK operations
 */
const clientId = process.env.NEXT_PUBLIC_THIRDWEB_API_KEY;

if (!clientId) {
  throw new Error(
    "NEXT_PUBLIC_THIRDWEB_API_KEY is not set in environment variables"
  );
}

export const thirdwebClient = createThirdwebClient({
  clientId,
});
