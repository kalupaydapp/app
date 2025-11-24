import { getContract } from "thirdweb";
import { base } from "thirdweb/chains";
import { getThirdwebClient } from "./thirdweb";

const XPHP_TOKEN_ADDRESS = process.env.NEXT_PUBLIC_XPHP_TOKEN_ADDRESS || "";

export const getXPHPContract = () => {
  return getContract({
    client: getThirdwebClient(),
    address: XPHP_TOKEN_ADDRESS,
    chain: base,
  });
};

export const XPHP_TOKEN = {
  address: XPHP_TOKEN_ADDRESS,
  decimals: 18,
  symbol: "XPHP",
  name: "XPHP Stablecoin",
};
