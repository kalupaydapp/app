import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Badge,
  Flex,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from "@chakra-ui/react";
import { FiArrowUpRight, FiArrowDownLeft, FiCheckCircle, FiDownload } from "react-icons/fi";

interface TransactionsSectionProps {
  onViewAll?: () => void;
  onAddCard?: () => void;
}

export const TransactionsSection: React.FC<TransactionsSectionProps> = ({
  onViewAll,
  onAddCard,
}) => {
  const transactions = [
    {
      type: "sent",
      name: "John Doe",
      category: "Personal Transfer",
      amount: "-500 XPHP",
      date: "Today 2:30 PM",
      icon: FiArrowUpRight,
      status: "Success",
    },
    {
      type: "received",
      name: "Jane Smith",
      category: "Wallet Top-up",
      amount: "+1,000 XPHP",
      date: "Yesterday 10:15 AM",
      icon: FiArrowDownLeft,
      status: "Success",
    },
    {
      type: "sent",
      name: "Electricity Bill",
      category: "Bill Payment",
      amount: "-250 XPHP",
      date: "Nov 22, 2024",
      icon: FiArrowUpRight,
      status: "Success",
    },
  ];

  return (
    <Box bg="white" borderRadius="20px" boxShadow="0 4px 16px rgba(0,0,0,0.08)" overflow="hidden">
      <Tabs variant="soft-rounded" colorScheme="green">
        <TabList bg="#f8f9fa" p={4} borderBottom="1px solid #f0f0f0">
          <Tab
            _selected={{
              bg: "white",
              color: "gcash.600",
              borderBottom: "3px solid",
              borderColor: "gcash.600",
            }}
            fontSize="sm"
            fontWeight="700"
          >
            Transactions
          </Tab>
          <Tab
            _selected={{
              bg: "white",
              color: "gcash.600",
              borderBottom: "3px solid",
              borderColor: "gcash.600",
            }}
            fontSize="sm"
            fontWeight="700"
          >
            Cards
          </Tab>
        </TabList>

        <TabPanels>
          {/* Transactions Tab */}
          <TabPanel p={0}>
            <VStack spacing={0} align="stretch">
              {transactions.map((tx, idx) => (
                <Box key={idx} borderBottom={idx < 2 ? "1px solid #f0f0f0" : "none"} p={4}>
                  <Flex justify="space-between" align="flex-start" _hover={{ bg: "#f9fafb" }} transition="all 0.2s" cursor="pointer" borderRadius="8px" px={2}>
                    <HStack spacing={3} flex={1}>
                      <Box
                        w={12}
                        h={12}
                        borderRadius="12px"
                        bg={tx.type === "sent" ? "#ffe0e0" : "#e0f5e0"}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        <Icon
                          as={tx.icon}
                          color={tx.type === "sent" ? "#d32f2f" : "#00a651"}
                          fontSize="20px"
                        />
                      </Box>
                      <VStack spacing={0.5} align="flex-start" flex={1}>
                        <Text fontSize="sm" fontWeight="700" color="#1a1a1a">
                          {tx.name}
                        </Text>
                        <Text fontSize="xs" color="#999">
                          {tx.category}
                        </Text>
                        <HStack spacing={2}>
                          <Text fontSize="xs" color="#ccc">
                            {tx.date}
                          </Text>
                          <Badge size="sm" bg="kalupay.50" color="kalupay.700" borderRadius="full" fontSize="9px">
                            {tx.status}
                          </Badge>
                        </HStack>
                      </VStack>
                    </HStack>
                    <VStack spacing={0} align="flex-end">
                      <Text
                        fontWeight="700"
                        fontSize="sm"
                        color={tx.type === "sent" ? "#d32f2f" : "#00a651"}
                      >
                        {tx.amount}
                      </Text>
                    </VStack>
                  </Flex>
                </Box>
              ))}
              <Box p={4} textAlign="center">
                <Button
                  size="sm"
                  variant="ghost"
                  color="gcash.600"
                  fontWeight="600"
                  rightIcon={<FiArrowDownLeft size={14} />}
                  onClick={onViewAll}
                >
                  View All Transactions
                </Button>
              </Box>
            </VStack>
          </TabPanel>

          {/* Cards Tab */}
          <TabPanel p={4}>
            <VStack spacing={4}>
              <Box
                w="full"
                bg="linear-gradient(135deg, #00873a 0%, #00a651 50%, #1abc9c 100%)"
                borderRadius="16px"
                p={4}
                color="white"
              >
                <Flex justify="space-between" align="flex-start" mb={2}>
                  <Text fontSize="xs" opacity={0.8}>
                    PRIMARY CARD
                  </Text>
                  <Icon as={FiCheckCircle} />
                </Flex>
                <Text fontSize="sm" fontFamily="monospace" fontWeight="700" mb={3} letterSpacing="1px">
                  4532 • • • • • • • • 8901
                </Text>
                <HStack justify="space-between" fontSize="xs">
                  <Text fontWeight="700">KALUPAY VISA</Text>
                  <Text opacity={0.8}>Expires 12/28</Text>
                </HStack>
              </Box>
              <Box w="full" bg="#f8f9fa" borderRadius="12px" p={4} textAlign="center" border="2px dashed #e0e0e0">
                <Button
                  size="sm"
                  variant="ghost"
                  color="gcash.600"
                  fontWeight="600"
                  leftIcon={<FiDownload size={14} />}
                  onClick={onAddCard}
                >
                  Add Another Card
                </Button>
              </Box>
            </VStack>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
};
