import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  HStack,
  VStack,
  Icon,
  Text,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  Select,
  Button,
  Box,
} from "@chakra-ui/react";
import { FiArrowUpRight, FiArrowDownLeft, FiCreditCard, FiArrowDown, FiArrowUp } from "react-icons/fi";

interface TransactionModalsProps {
  account: any;
  sendModal: {
    isOpen: boolean;
    onClose: () => void;
  };
  receiveModal: {
    isOpen: boolean;
    onClose: () => void;
  };
  billsModal: {
    isOpen: boolean;
    onClose: () => void;
  };
  depositModal: {
    isOpen: boolean;
    onClose: () => void;
  };
  withdrawalModal: {
    isOpen: boolean;
    onClose: () => void;
  };
  recipient: string;
  setRecipient: (value: string) => void;
  amount: string;
  setAmount: (value: string) => void;
  billProvider: string;
  setBillProvider: (value: string) => void;
  accountNumber: string;
  setAccountNumber: (value: string) => void;
  billAmount: string;
  setBillAmount: (value: string) => void;
  depositAmount: string;
  setDepositAmount: (value: string) => void;
  depositPaymentMethod: string;
  setDepositPaymentMethod: (value: string) => void;
  withdrawalAmount: string;
  setWithdrawalAmount: (value: string) => void;
  withdrawalMethod: string;
  setWithdrawalMethod: (value: string) => void;
  withdrawalAccount: string;
  setWithdrawalAccount: (value: string) => void;
  onSendMoney: () => void;
  onPayBills: () => void;
  onCopyAddress: () => void;
  onDeposit: () => void;
  onWithdraw: () => void;
}

export const TransactionModals: React.FC<TransactionModalsProps> = ({
  account,
  sendModal,
  receiveModal,
  billsModal,
  depositModal,
  withdrawalModal,
  recipient,
  setRecipient,
  amount,
  setAmount,
  billProvider,
  setBillProvider,
  accountNumber,
  setAccountNumber,
  billAmount,
  setBillAmount,
  depositAmount,
  setDepositAmount,
  depositPaymentMethod,
  setDepositPaymentMethod,
  withdrawalAmount,
  setWithdrawalAmount,
  withdrawalMethod,
  setWithdrawalMethod,
  withdrawalAccount,
  setWithdrawalAccount,
  onSendMoney,
  onPayBills,
  onCopyAddress,
  onDeposit,
  onWithdraw,
}) => {
  return (
    <>
      {/* Send Money Modal */}
      <Modal isOpen={sendModal.isOpen} onClose={sendModal.onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.3)" backdropFilter="blur(2px)" />
        <ModalContent borderRadius="20px" boxShadow="0 20px 60px rgba(0,0,0,0.15)">
          <ModalHeader pt={8} pb={4}>
            <HStack>
              <Icon as={FiArrowUpRight} color="kalupay.600" fontSize="24px" />
              <Text fontSize="xl" fontWeight="900" color="#1a1a1a">
                Send Money
              </Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Recipient Address or Phone
                </FormLabel>
                <Input
                  placeholder="Enter recipient address"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  focusBorderColor="kalupay.600"
                  borderRadius="10px"
                  fontSize="sm"
                />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Amount
                </FormLabel>
                <InputGroup>
                  <Input
                    placeholder="0.00"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    focusBorderColor="kalupay.600"
                    borderRadius="10px"
                    fontSize="sm"
                  />
                  <InputRightElement pointerEvents="none" fontSize="sm" color="#999" pr={4}>
                    XPHP
                  </InputRightElement>
                </InputGroup>
              </FormControl>
              <Box bg="#f5f5f5" borderRadius="10px" p={3} width="100%">
                <HStack justify="space-between" fontSize="xs">
                  <Text color="#999">Transaction Fee</Text>
                  <Text fontWeight="700" color="#1a1a1a">
                    0.01 XPHP
                  </Text>
                </HStack>
              </Box>
              <Button
                w="full"
                bg="kalupay.600"
                color="white"
                fontWeight="700"
                borderRadius="10px"
                _hover={{ bg: "kalupay.700" }}
                onClick={onSendMoney}
              >
                Send Now
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Receive Money Modal */}
      <Modal isOpen={receiveModal.isOpen} onClose={receiveModal.onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.3)" backdropFilter="blur(2px)" />
        <ModalContent borderRadius="20px" boxShadow="0 20px 60px rgba(0,0,0,0.15)">
          <ModalHeader pt={8} pb={4}>
            <HStack>
              <Icon as={FiArrowDownLeft} color="kalupay.600" fontSize="24px" />
              <Text fontSize="xl" fontWeight="900" color="#1a1a1a">
                Receive Money
              </Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <VStack spacing={6}>
              <Box width="100%">
                <Text fontSize="xs" color="#999" mb={2} fontWeight="700" textTransform="uppercase">
                  Your Wallet Address
                </Text>
                <Box
                  bg="#f5f5f5"
                  border="2px dashed #ddd"
                  borderRadius="12px"
                  p={4}
                  cursor="pointer"
                  onClick={onCopyAddress}
                  _hover={{ bg: "#f0f9f4" }}
                >
                  <Text
                    fontSize="xs"
                    fontFamily="monospace"
                    color="#1a1a1a"
                    wordBreak="break-all"
                    fontWeight="600"
                  >
                    {account.address}
                  </Text>
                </Box>
              </Box>
              <Box width="100%" bg="kalupay.50" borderRadius="12px" p={4} border="1px solid #d0e8dd" textAlign="center">
                <Text fontSize="sm" color="kalupay.800" fontWeight="600">
                  Share this address to receive payments
                </Text>
              </Box>
              <Button
                w="full"
                bg="kalupay.600"
                color="white"
                fontWeight="700"
                borderRadius="10px"
                _hover={{ bg: "kalupay.700" }}
                onClick={onCopyAddress}
              >
                Copy Address
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Pay Bills Modal */}
      <Modal isOpen={billsModal.isOpen} onClose={billsModal.onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.3)" backdropFilter="blur(2px)" />
        <ModalContent borderRadius="20px" boxShadow="0 20px 60px rgba(0,0,0,0.15)">
          <ModalHeader pt={8} pb={4}>
            <HStack>
              <Icon as={FiCreditCard} color="kalupay.600" fontSize="24px" />
              <Text fontSize="xl" fontWeight="900" color="#1a1a1a">
                Pay Bills
              </Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Service Provider
                </FormLabel>
                <Select
                  value={billProvider}
                  onChange={(e) => setBillProvider(e.target.value)}
                  focusBorderColor="kalupay.600"
                  borderRadius="10px"
                  fontSize="sm"
                  placeholder="Select provider"
                >
                  <option value="Electricity">⚡ Electricity</option>
                  <option value="Water">💧 Water</option>
                  <option value="Internet">📡 Internet</option>
                  <option value="Mobile">📱 Mobile</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Account Number
                </FormLabel>
                <Input
                  placeholder="Enter account number"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  focusBorderColor="kalupay.600"
                  borderRadius="10px"
                  fontSize="sm"
                />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Amount
                </FormLabel>
                <InputGroup>
                  <Input
                    placeholder="0.00"
                    type="number"
                    value={billAmount}
                    onChange={(e) => setBillAmount(e.target.value)}
                    focusBorderColor="kalupay.600"
                    borderRadius="10px"
                    fontSize="sm"
                  />
                  <InputRightElement pointerEvents="none" fontSize="sm" color="#999" pr={4}>
                    PHP
                  </InputRightElement>
                </InputGroup>
              </FormControl>
              <Button
                w="full"
                bg="kalupay.600"
                color="white"
                fontWeight="700"
                borderRadius="10px"
                _hover={{ bg: "kalupay.700" }}
                onClick={onPayBills}
              >
                Pay Bill
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Deposit Modal */}
      <Modal isOpen={depositModal.isOpen} onClose={depositModal.onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.3)" backdropFilter="blur(2px)" />
        <ModalContent borderRadius="20px" boxShadow="0 20px 60px rgba(0,0,0,0.15)">
          <ModalHeader pt={8} pb={4}>
            <HStack>
              <Icon as={FiArrowDown} color="kalupay.600" fontSize="24px" />
              <Text fontSize="xl" fontWeight="900" color="#1a1a1a">
                Deposit Fiat to XPHP
              </Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Payment Method
                </FormLabel>
                <Select
                  value={depositPaymentMethod}
                  onChange={(e) => setDepositPaymentMethod(e.target.value)}
                  focusBorderColor="kalupay.600"
                  borderRadius="10px"
                  fontSize="sm"
                  placeholder="Select payment method"
                >
                  <option value="Bank Transfer">🏦 Bank Transfer</option>
                  <option value="Debit Card">💳 Debit Card</option>
                  <option value="GCash">📱 GCash</option>
                  <option value="PayMaya">📱 PayMaya</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Amount (PHP)
                </FormLabel>
                <InputGroup>
                  <Input
                    placeholder="0.00"
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    focusBorderColor="kalupay.600"
                    borderRadius="10px"
                    fontSize="sm"
                  />
                  <InputRightElement pointerEvents="none" fontSize="sm" color="#999" pr={4}>
                    PHP
                  </InputRightElement>
                </InputGroup>
              </FormControl>
              <Box bg="#f5f5f5" borderRadius="10px" p={3} width="100%">
                <VStack align="flex-start" spacing={2} fontSize="xs">
                  <HStack justify="space-between" width="100%">
                    <Text color="#999">You will receive</Text>
                    <Text fontWeight="700" color="#1a1a1a">
                      {depositAmount || "0"} XPHP
                    </Text>
                  </HStack>
                  <HStack justify="space-between" width="100%">
                    <Text color="#999">Processing fee</Text>
                    <Text fontWeight="700" color="#1a1a1a">
                      PHP {(parseFloat(depositAmount || "0") * 0.02).toFixed(2)}
                    </Text>
                  </HStack>
                </VStack>
              </Box>
              <Button
                w="full"
                bg="kalupay.600"
                color="white"
                fontWeight="700"
                borderRadius="10px"
                _hover={{ bg: "kalupay.700" }}
                onClick={onDeposit}
              >
                Proceed to Deposit
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Withdrawal Modal */}
      <Modal isOpen={withdrawalModal.isOpen} onClose={withdrawalModal.onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.3)" backdropFilter="blur(2px)" />
        <ModalContent borderRadius="20px" boxShadow="0 20px 60px rgba(0,0,0,0.15)">
          <ModalHeader pt={8} pb={4}>
            <HStack>
              <Icon as={FiArrowUp} color="kalupay.600" fontSize="24px" />
              <Text fontSize="xl" fontWeight="900" color="#1a1a1a">
                Withdraw XPHP to Fiat
              </Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={8}>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Withdrawal Method
                </FormLabel>
                <Select
                  value={withdrawalMethod}
                  onChange={(e) => setWithdrawalMethod(e.target.value)}
                  focusBorderColor="kalupay.600"
                  borderRadius="10px"
                  fontSize="sm"
                  placeholder="Select withdrawal method"
                >
                  <option value="Bank Transfer">🏦 Bank Transfer</option>
                  <option value="Debit Card">💳 Debit Card</option>
                  <option value="GCash">📱 GCash</option>
                  <option value="PayMaya">📱 PayMaya</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Account/Recipient Details
                </FormLabel>
                <Input
                  placeholder="Enter bank account or recipient details"
                  value={withdrawalAccount}
                  onChange={(e) => setWithdrawalAccount(e.target.value)}
                  focusBorderColor="kalupay.600"
                  borderRadius="10px"
                  fontSize="sm"
                />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="700" color="#666">
                  Amount (XPHP)
                </FormLabel>
                <InputGroup>
                  <Input
                    placeholder="0.00"
                    type="number"
                    value={withdrawalAmount}
                    onChange={(e) => setWithdrawalAmount(e.target.value)}
                    focusBorderColor="kalupay.600"
                    borderRadius="10px"
                    fontSize="sm"
                  />
                  <InputRightElement pointerEvents="none" fontSize="sm" color="#999" pr={4}>
                    XPHP
                  </InputRightElement>
                </InputGroup>
              </FormControl>
              <Box bg="#f5f5f5" borderRadius="10px" p={3} width="100%">
                <VStack align="flex-start" spacing={2} fontSize="xs">
                  <HStack justify="space-between" width="100%">
                    <Text color="#999">You will receive</Text>
                    <Text fontWeight="700" color="#1a1a1a">
                      PHP {(parseFloat(withdrawalAmount || "0")).toFixed(2)}
                    </Text>
                  </HStack>
                  <HStack justify="space-between" width="100%">
                    <Text color="#999">Processing fee</Text>
                    <Text fontWeight="700" color="#1a1a1a">
                      PHP {(parseFloat(withdrawalAmount || "0") * 0.025).toFixed(2)}
                    </Text>
                  </HStack>
                  <HStack justify="space-between" width="100%" pt={2} borderTopWidth="1px" borderColor="#ddd">
                    <Text color="#666" fontWeight="600">Total after fee</Text>
                    <Text fontWeight="700" color="#1a1a1a">
                      PHP {(parseFloat(withdrawalAmount || "0") - (parseFloat(withdrawalAmount || "0") * 0.025)).toFixed(2)}
                    </Text>
                  </HStack>
                </VStack>
              </Box>
              <Button
                w="full"
                bg="kalupay.600"
                color="white"
                fontWeight="700"
                borderRadius="10px"
                _hover={{ bg: "kalupay.700" }}
                onClick={onWithdraw}
              >
                Proceed to Withdraw
              </Button>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
