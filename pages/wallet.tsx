import {
  Box,
  VStack,
  useToast,
  useDisclosure,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useActiveAccount } from "thirdweb/react";
import { WalletHeader } from "../components/WalletHeader";
import { CardSection } from "../components/CardSection";
import { TransactionsSection } from "../components/TransactionsSection";
import { QuickActions } from "../components/QuickActions";
import { AddressCard } from "../components/AddressCard";
import { SecurityBanners } from "../components/SecurityBanners";
import { TransactionModals } from "../components/TransactionModals";

export default function WalletPage() {
  const router = useRouter();
  const account = useActiveAccount();
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [billProvider, setBillProvider] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [billAmount, setBillAmount] = useState("");
  const [depositAmount, setDepositAmount] = useState("");
  const [depositPaymentMethod, setDepositPaymentMethod] = useState("");
  const [withdrawalAmount, setWithdrawalAmount] = useState("");
  const [withdrawalMethod, setWithdrawalMethod] = useState("");
  const [withdrawalAccount, setWithdrawalAccount] = useState("");

  const sendModal = useDisclosure();
  const receiveModal = useDisclosure();
  const billsModal = useDisclosure();
  const depositModal = useDisclosure();
  const withdrawalModal = useDisclosure();

  useEffect(() => {
    if (!account) {
      router.push("/onboarding");
    }
  }, [account, router]);

  const handleCopyAddress = () => {
    if (account?.address) {
      navigator.clipboard.writeText(account.address);
      setCopied(true);
      toast({
        title: "Address copied!",
        status: "success",
        duration: 2,
        isClosable: true,
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleComingSoon = (feature: string) => {
    toast({
      title: `${feature} Coming Soon!`,
      description: "This feature is under development.",
      status: "info",
      duration: 3,
      isClosable: true,
      position: "top",
    });
  };

  const handleSendMoney = () => {
    if (!recipient || !amount) {
      toast({
        title: "Please fill all fields",
        status: "warning",
        duration: 2,
        isClosable: true,
      });
      return;
    }
    toast({
      title: "✅ Transaction sent!",
      description: `PHP ${amount} to ${recipient}`,
      status: "success",
      duration: 3,
      isClosable: true,
    });
    setRecipient("");
    setAmount("");
    sendModal.onClose();
  };

  const handlePayBills = () => {
    if (!billProvider || !accountNumber || !billAmount) {
      toast({
        title: "Please fill all fields",
        status: "warning",
        duration: 2,
        isClosable: true,
      });
      return;
    }
    toast({
      title: "✅ Bill payment sent!",
      description: `PHP ${billAmount} to ${billProvider}`,
      status: "success",
      duration: 3,
      isClosable: true,
    });
    setBillProvider("");
    setAccountNumber("");
    setBillAmount("");
    billsModal.onClose();
  };

  const handleDeposit = () => {
    if (!depositPaymentMethod || !depositAmount) {
      toast({
        title: "Please fill all fields",
        status: "warning",
        duration: 2,
        isClosable: true,
      });
      return;
    }
    toast({
      title: "✅ Deposit initiated!",
      description: `PHP ${depositAmount} to ${depositPaymentMethod}`,
      status: "success",
      duration: 3,
      isClosable: true,
    });
    setDepositPaymentMethod("");
    setDepositAmount("");
    depositModal.onClose();
  };

  const handleWithdraw = () => {
    if (!withdrawalMethod || !withdrawalAccount || !withdrawalAmount) {
      toast({
        title: "Please fill all fields",
        status: "warning",
        duration: 2,
        isClosable: true,
      });
      return;
    }
    toast({
      title: "✅ Withdrawal initiated!",
      description: `${withdrawalAmount} XPHP to ${withdrawalMethod}`,
      status: "success",
      duration: 3,
      isClosable: true,
    });
    setWithdrawalMethod("");
    setWithdrawalAccount("");
    setWithdrawalAmount("");
    withdrawalModal.onClose();
  };

  if (!account) {
    return (
      <Box minH="100vh" bg="white" display="flex" alignItems="center" justifyContent="center">
        Loading...
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="#f7f8fa">
      {/* Header */}
      <WalletHeader
        showBalance={showBalance}
        onToggleBalance={() => setShowBalance(!showBalance)}
        onNotifications={() => handleComingSoon("Notifications")}
        onSettings={() => handleComingSoon("Settings")}
        onSend={sendModal.onOpen}
        onReceive={receiveModal.onOpen}
        onBills={billsModal.onOpen}
        onDeposit={depositModal.onOpen}
        onWithdraw={withdrawalModal.onOpen}
      />

      {/* Main Content */}
      <VStack spacing={0} align="stretch">
        <VStack spacing={4} px={6} py={6} align="stretch" maxW="600px" mx="auto" w="full">
          {/* Card Section */}
          <CardSection
            showBalance={showBalance}
            onRequestCard={() => handleComingSoon("Request Card")}
            onCardSettings={() => handleComingSoon("Card Settings")}
          />

          {/* Transactions & Cards Tabs */}
          <TransactionsSection
            onViewAll={() => {}}
            onAddCard={() => handleComingSoon("Add Card")}
          />

          {/* Quick Actions Grid */}
          <QuickActions
            onQRCode={receiveModal.onOpen}
            onRewards={() => handleComingSoon("Rewards")}
            onExchange={() => handleComingSoon("Exchange")}
            onAddress={handleCopyAddress}
          />

          {/* Address Card */}
          <AddressCard
            address={account.address}
            copied={copied}
            onCopy={handleCopyAddress}
          />

          {/* Security Banners */}
          <SecurityBanners />
        </VStack>

        {/* Spacer */}
        <Box h={6} />
      </VStack>

      {/* Modals */}
      <TransactionModals
        account={account}
        sendModal={sendModal}
        receiveModal={receiveModal}
        billsModal={billsModal}
        depositModal={depositModal}
        withdrawalModal={withdrawalModal}
        recipient={recipient}
        setRecipient={setRecipient}
        amount={amount}
        setAmount={setAmount}
        billProvider={billProvider}
        setBillProvider={setBillProvider}
        accountNumber={accountNumber}
        setAccountNumber={setAccountNumber}
        billAmount={billAmount}
        setBillAmount={setBillAmount}
        depositAmount={depositAmount}
        setDepositAmount={setDepositAmount}
        depositPaymentMethod={depositPaymentMethod}
        setDepositPaymentMethod={setDepositPaymentMethod}
        withdrawalAmount={withdrawalAmount}
        setWithdrawalAmount={setWithdrawalAmount}
        withdrawalMethod={withdrawalMethod}
        setWithdrawalMethod={setWithdrawalMethod}
        withdrawalAccount={withdrawalAccount}
        setWithdrawalAccount={setWithdrawalAccount}
        onSendMoney={handleSendMoney}
        onPayBills={handlePayBills}
        onDeposit={handleDeposit}
        onWithdraw={handleWithdraw}
        onCopyAddress={handleCopyAddress}
      />
    </Box>
  );
}
