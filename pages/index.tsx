import { useRouter } from "next/router";
import { useEffect } from "react";
import { useActiveAccount } from "thirdweb/react";

export default function Home() {
  const router = useRouter();
  const account = useActiveAccount();

  useEffect(() => {
    if (account) {
      router.replace("/wallet");
    } else {
      router.replace("/landing");
    }
  }, [account, router]);

  return null;
}
