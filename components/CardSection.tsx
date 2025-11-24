import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Badge,
  Flex,
  Grid,
} from "@chakra-ui/react";
import { FiZap, FiLock, FiDownload, FiSettings } from "react-icons/fi";

interface CardSectionProps {
  showBalance: boolean;
  onRequestCard: () => void;
  onCardSettings: () => void;
}

export const CardSection: React.FC<CardSectionProps> = ({
  showBalance,
  onRequestCard,
  onCardSettings,
}) => {
  return (
    <Box
      bg="white"
      borderRadius="20px"
      p={6}
      boxShadow="0 4px 16px rgba(0,0,0,0.08)"
    >
      <Flex justify="space-between" align="flex-start" mb={6}>
        <VStack align="flex-start" spacing={1}>
          <Text fontSize="xs" fontWeight="700" color="#999" textTransform="uppercase">
            Primary Card
          </Text>
          <Text fontSize="md" fontWeight="900" color="#1a1a1a">
            KaluPay Visa Debit
          </Text>
        </VStack>
        <Badge bg="kalupay.600" color="white" borderRadius="full" px={2} py={1} fontSize="xs">
          Coming Soon
        </Badge>
      </Flex>

      {/* Card Visual */}
      <Box
        bg="linear-gradient(135deg, #00873a 0%, #00a651 50%, #1abc9c 100%)"
        borderRadius="16px"
        p={5}
        color="white"
        boxShadow="0 12px 32px rgba(0, 166, 81, 0.25)"
        position="relative"
        overflow="hidden"
        mb={5}
        cursor="pointer"
        transition="all 0.3s"
        _hover={{ transform: "translateY(-4px)", boxShadow: "0 16px 48px rgba(0, 166, 81, 0.35)" }}
      >
        <Box position="absolute" top="-20%" right="-15%" w="250px" h="250px" borderRadius="full" bg="rgba(255, 255, 255, 0.1)" zIndex={0} />
        <VStack spacing={4} position="relative" zIndex={1} align="stretch">
          <HStack justify="space-between">
            <VStack align="flex-start" spacing={0}>
              <Text fontSize="xs" opacity={0.8}>
                BALANCE
              </Text>
              <Text fontSize="xl" fontWeight="900">
                {showBalance ? "PHP 25,500" : "••••••"}
              </Text>
            </VStack>
            <Icon as={FiZap} fontSize="28px" opacity={0.9} />
          </HStack>

          <Text fontSize="xs" fontFamily="monospace" fontWeight="700" letterSpacing="2px" opacity={0.9}>
            4532 • • • • • • • • 8901
          </Text>

          <HStack justify="space-between" fontSize="xs">
            <VStack align="flex-start" spacing={0}>
              <Text opacity={0.7} fontSize="10px">
                CARDHOLDER
              </Text>
              <Text fontWeight="700">YOUR NAME</Text>
            </VStack>
            <VStack align="flex-end" spacing={0}>
              <Text opacity={0.7} fontSize="10px">
                EXPIRES
              </Text>
              <Text fontWeight="700">12/28</Text>
            </VStack>
            <Icon as={FiLock} fontSize="16px" opacity={0.8} />
          </HStack>
        </VStack>
        <Box position="absolute" top={4} right={4} fontSize="2xl" zIndex={2}>
          ◆
        </Box>
      </Box>

      {/* Card Stats */}
      <Grid templateColumns="1fr 1fr" gap={3} mb={5}>
        <Box bg="kalupay.50" borderRadius="12px" p={3} border="1px solid #d0e8dd">
          <Text fontSize="10px" color="#999" fontWeight="700" textTransform="uppercase" mb={1}>
            Monthly Spend
          </Text>
          <Text fontSize="lg" fontWeight="900" color="kalupay.700">
            PHP 5,200
          </Text>
          <Text fontSize="xs" color="#999" mt={1}>
            +12% from last month
          </Text>
        </Box>
        <Box bg="blue.50" borderRadius="12px" p={3} border="1px solid #bce6f5">
          <Text fontSize="10px" color="#999" fontWeight="700" textTransform="uppercase" mb={1}>
            Available Credit
          </Text>
          <Text fontSize="lg" fontWeight="900" color="blue.700">
            PHP 194,800
          </Text>
          <Text fontSize="xs" color="#999" mt={1}>
            Credit limit: 200K
          </Text>
        </Box>
      </Grid>

      {/* Card Actions */}
      <Grid templateColumns="1fr 1fr" gap={3}>
        <Button
          size="sm"
          variant="outline"
          borderColor="kalupay.600"
          color="kalupay.600"
          borderRadius="10px"
          leftIcon={<FiDownload size={14} />}
          onClick={onRequestCard}
          fontWeight="600"
        >
          Request Card
        </Button>
        <Button
          size="sm"
          variant="outline"
          borderColor="kalupay.600"
          color="kalupay.600"
          borderRadius="10px"
          leftIcon={<FiSettings size={14} />}
          onClick={onCardSettings}
          fontWeight="600"
        >
          Settings
        </Button>
      </Grid>
    </Box>
  );
};
