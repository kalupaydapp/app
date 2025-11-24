import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Flex,
} from "@chakra-ui/react";
import { FiShield, FiCheckCircle, FiCopy } from "react-icons/fi";

interface AddressCardProps {
  address: string;
  copied: boolean;
  onCopy: () => void;
}

export const AddressCard: React.FC<AddressCardProps> = ({
  address,
  copied,
  onCopy,
}) => {
  return (
    <Box bg="white" borderRadius="20px" p={6} boxShadow="0 4px 16px rgba(0,0,0,0.08)">
      <VStack spacing={4} align="stretch">
        <Flex justify="space-between" align="center">
          <VStack align="flex-start" spacing={1}>
            <Text fontSize="sm" fontWeight="700" color="#666" textTransform="uppercase">
              Blockchain Address
            </Text>
            <Text fontSize="xs" color="kalupay.600" fontWeight="600">
              Base Network
            </Text>
          </VStack>
          <Icon as={FiShield} fontSize="20px" color="kalupay.600" />
        </Flex>
        <Box
          bg="#f8f9fa"
          border="2px dashed #e0e0e0"
          borderRadius="12px"
          p={4}
          position="relative"
          cursor="pointer"
          onClick={onCopy}
          _hover={{ bg: "#f0f9f4", borderColor: "kalupay.600" }}
          transition="all 0.2s"
        >
          <Text
            fontSize="xs"
            fontFamily="monospace"
            color="#1a1a1a"
            wordBreak="break-all"
            fontWeight="600"
          >
            {address}
          </Text>
          {copied && (
            <HStack position="absolute" right={4} top={4} spacing={1} color="kalupay.600">
              <Icon as={FiCheckCircle} size={16} />
              <Text fontSize="xs" fontWeight="700">
                Copied!
              </Text>
            </HStack>
          )}
        </Box>
        <Button
          w="full"
          size="sm"
          variant="outline"
          leftIcon={<FiCopy size={16} />}
          borderColor="kalupay.600"
          color="kalupay.600"
          onClick={onCopy}
          _hover={{ bg: "#f0f9f4" }}
          borderRadius="10px"
          fontWeight="600"
        >
          Copy Address
        </Button>
      </VStack>
    </Box>
  );
};
