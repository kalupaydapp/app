import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Badge,
  Tooltip,
  Grid,
  Flex,
} from "@chakra-ui/react";
import { FiBell, FiSettings, FiEye, FiEyeOff, FiArrowUpRight, FiArrowDownLeft, FiCreditCard, FiArrowDown, FiArrowUp } from "react-icons/fi";

interface WalletHeaderProps {
  showBalance: boolean;
  onToggleBalance: () => void;
  onNotifications: () => void;
  onSettings: () => void;
  onSend: () => void;
  onReceive: () => void;
  onBills: () => void;
  onDeposit: () => void;
  onWithdraw: () => void;
}

export const WalletHeader: React.FC<WalletHeaderProps> = ({
  showBalance,
  onToggleBalance,
  onNotifications,
  onSettings,
  onSend,
  onReceive,
  onBills,
  onDeposit,
  onWithdraw,
}) => {
  return (
    <Box
      bg="linear-gradient(135deg, #00873a 0%, #00a651 100%)"
      color="white"
      pt={6}
      pb={16}
      position="relative"
      overflow="hidden"
    >
      <Box position="absolute" top={-40} right={-40} w={200} h={200} borderRadius="full" bg="rgba(255,255,255,0.1)" />
      <Box position="absolute" bottom={-60} left={-60} w={250} h={250} borderRadius="full" bg="rgba(255,255,255,0.08)" />

      <VStack spacing={6} px={6} position="relative" zIndex={1} align="stretch" maxW="600px" mx="auto">
        {/* Top Navigation */}
        <Flex justify="space-between" align="center">
          <VStack spacing={0} align="flex-start">
            <Text fontSize="xs" opacity={0.9} fontWeight="500">
              Welcome back,
            </Text>
            <Text fontSize="2xl" fontWeight="900">
              💚 KaluPay
            </Text>
          </VStack>
          <HStack spacing={3}>
            <Tooltip label="Notifications" placement="bottom">
              <Button
                size="sm"
                variant="ghost"
                _hover={{ bg: "rgba(255,255,255,0.15)" }}
                onClick={onNotifications}
                position="relative"
              >
                <FiBell size={20} />
                <Badge position="absolute" top={0} right={0} bg="red.500" borderRadius="full" w={2} h={2} />
              </Button>
            </Tooltip>
            <Tooltip label="Settings" placement="bottom">
              <Button
                size="sm"
                variant="ghost"
                _hover={{ bg: "rgba(255,255,255,0.15)" }}
                onClick={onSettings}
              >
                <FiSettings size={20} />
              </Button>
            </Tooltip>
          </HStack>
        </Flex>

        {/* Main Balance Card */}
        <Box
          bg="rgba(255,255,255,0.12)"
          backdropFilter="blur(10px)"
          borderRadius="20px"
          p={6}
          border="1px solid rgba(255,255,255,0.2)"
        >
          <HStack justify="space-between" mb={4}>
            <VStack align="flex-start" spacing={0}>
              <Text fontSize="xs" opacity={0.85} fontWeight="500">
                Total Balance
              </Text>
              <Text fontSize="xs" opacity={0.7}>
                Base Network
              </Text>
            </VStack>
            <Tooltip label={showBalance ? "Hide balance" : "Show balance"} placement="bottom">
              <Button size="xs" variant="ghost" onClick={onToggleBalance}>
                <Icon as={showBalance ? FiEyeOff : FiEye} />
              </Button>
            </Tooltip>
          </HStack>
          <Text fontSize="5xl" fontWeight="900" letterSpacing={-2} mb={3}>
            {showBalance ? "PHP 25,500" : "••••••"}
          </Text>
          <Text fontSize="xs" opacity={0.75} fontWeight="500">
            XPHP Stablecoin on Base
          </Text>
        </Box>

        {/* Quick Action Buttons */}
        <Grid templateColumns={{ base: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(5, 1fr)" }} gap={3}>
          <Tooltip label="Send Money" placement="top">
            <Button
              flexDirection="column"
              height="auto"
              py={4}
              bg="rgba(255,255,255,0.2)"
              color="white"
              border="1px solid rgba(255,255,255,0.3)"
              borderRadius="16px"
              _hover={{ bg: "rgba(255,255,255,0.3)" }}
              onClick={onSend}
              transition="all 0.2s"
            >
              <Icon as={FiArrowUpRight} fontSize="24px" mb={1} />
              <Text fontSize="xs" fontWeight="700">
                Send
              </Text>
            </Button>
          </Tooltip>

          <Tooltip label="Receive Money" placement="top">
            <Button
              flexDirection="column"
              height="auto"
              py={4}
              bg="rgba(255,255,255,0.2)"
              color="white"
              border="1px solid rgba(255,255,255,0.3)"
              borderRadius="16px"
              _hover={{ bg: "rgba(255,255,255,0.3)" }}
              onClick={onReceive}
              transition="all 0.2s"
            >
              <Icon as={FiArrowDownLeft} fontSize="24px" mb={1} />
              <Text fontSize="xs" fontWeight="700">
                Receive
              </Text>
            </Button>
          </Tooltip>

          <Tooltip label="Pay Bills" placement="top">
            <Button
              flexDirection="column"
              height="auto"
              py={4}
              bg="rgba(255,255,255,0.2)"
              color="white"
              border="1px solid rgba(255,255,255,0.3)"
              borderRadius="16px"
              _hover={{ bg: "rgba(255,255,255,0.3)" }}
              onClick={onBills}
              transition="all 0.2s"
            >
              <Icon as={FiCreditCard} fontSize="24px" mb={1} />
              <Text fontSize="xs" fontWeight="700">
                Bills
              </Text>
            </Button>
          </Tooltip>

          <Tooltip label="Deposit Fiat" placement="top">
            <Button
              flexDirection="column"
              height="auto"
              py={4}
              bg="rgba(255,255,255,0.2)"
              color="white"
              border="1px solid rgba(255,255,255,0.3)"
              borderRadius="16px"
              _hover={{ bg: "rgba(255,255,255,0.3)" }}
              onClick={onDeposit}
              transition="all 0.2s"
            >
              <Icon as={FiArrowDown} fontSize="24px" mb={1} />
              <Text fontSize="xs" fontWeight="700">
                Deposit
              </Text>
            </Button>
          </Tooltip>

          <Tooltip label="Withdraw to Fiat" placement="top">
            <Button
              flexDirection="column"
              height="auto"
              py={4}
              bg="rgba(255,255,255,0.2)"
              color="white"
              border="1px solid rgba(255,255,255,0.3)"
              borderRadius="16px"
              _hover={{ bg: "rgba(255,255,255,0.3)" }}
              onClick={onWithdraw}
              transition="all 0.2s"
            >
              <Icon as={FiArrowUp} fontSize="24px" mb={1} />
              <Text fontSize="xs" fontWeight="700">
                Withdraw
              </Text>
            </Button>
          </Tooltip>
        </Grid>
      </VStack>
    </Box>
  );
};
