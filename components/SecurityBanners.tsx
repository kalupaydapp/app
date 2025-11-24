import {
  Box,
  Flex,
  HStack,
  VStack,
  Icon,
  Text,
} from "@chakra-ui/react";
import { FiCheckCircle, FiShield } from "react-icons/fi";

export const SecurityBanners: React.FC = () => {
  return (
    <Flex gap={3} direction={["column", "row"]}>
      <Box
        bg="linear-gradient(135deg, #f0f9f4 0%, #e8f5e9 100%)"
        borderRadius="16px"
        border="2px solid #d0e8dd"
        p={4}
        flex={1}
      >
        <HStack spacing={3}>
          <Icon as={FiCheckCircle} color="kalupay.600" fontSize="24px" />
          <VStack spacing={0.5} align="flex-start">
            <Text fontSize="xs" fontWeight="800" color="kalupay.800">
              Account Verified
            </Text>
            <Text fontSize="xs" color="kalupay.700">
              All safety checks passed
            </Text>
          </VStack>
        </HStack>
      </Box>

      <Box
        bg="linear-gradient(135deg, #f0f3ff 0%, #e8eeff 100%)"
        borderRadius="16px"
        border="2px solid #dce5ff"
        p={4}
        flex={1}
      >
        <HStack spacing={3}>
          <Icon as={FiShield} color="blue.600" fontSize="24px" />
          <VStack spacing={0.5} align="flex-start">
            <Text fontSize="xs" fontWeight="800" color="blue.800">
              Secured by Base
            </Text>
            <Text fontSize="xs" color="blue.700">
              Blockchain verified
            </Text>
          </VStack>
        </HStack>
      </Box>
    </Flex>
  );
};
