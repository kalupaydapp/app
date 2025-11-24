import {
  Box,
  Grid,
  Icon,
  Text,
  Tooltip,
} from "@chakra-ui/react";
import { FiCode, FiTrendingUp, FiRefreshCw, FiCopy } from "react-icons/fi";

interface QuickActionsProps {
  onQRCode: () => void;
  onRewards: () => void;
  onExchange: () => void;
  onAddress: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onQRCode,
  onRewards,
  onExchange,
  onAddress,
}) => {
  return (
    <Grid templateColumns="repeat(2, 1fr)" gap={3}>
      <Tooltip label="Display QR code for receiving" placement="top">
        <Box
          bg="white"
          borderRadius="16px"
          p={4}
          boxShadow="0 2px 8px rgba(0,0,0,0.05)"
          cursor="pointer"
          _hover={{ boxShadow: "0 8px 16px rgba(0,166,81,0.12)" }}
          transition="all 0.2s"
          onClick={onQRCode}
          border="1px solid #f0f0f0"
        >
          <Icon as={FiCode} fontSize="24px" color="kalupay.600" mb={2} />
          <Text fontSize="sm" fontWeight="700" color="#1a1a1a">
            QR Code
          </Text>
          <Text fontSize="xs" color="#999">
            Share address
          </Text>
        </Box>
      </Tooltip>

      <Tooltip label="Coming soon" placement="top">
        <Box
          bg="white"
          borderRadius="16px"
          p={4}
          boxShadow="0 2px 8px rgba(0,0,0,0.05)"
          cursor="pointer"
          _hover={{ boxShadow: "0 8px 16px rgba(0,166,81,0.12)" }}
          transition="all 0.2s"
          onClick={onRewards}
          border="1px solid #f0f0f0"
          opacity={0.7}
        >
          <Icon as={FiTrendingUp} fontSize="24px" color="kalupay.600" mb={2} />
          <Text fontSize="sm" fontWeight="700" color="#1a1a1a">
            Rewards
          </Text>
          <Text fontSize="xs" color="#999">
            Soon
          </Text>
        </Box>
      </Tooltip>

      <Tooltip label="Coming soon" placement="top">
        <Box
          bg="white"
          borderRadius="16px"
          p={4}
          boxShadow="0 2px 8px rgba(0,0,0,0.05)"
          cursor="pointer"
          _hover={{ boxShadow: "0 8px 16px rgba(0,166,81,0.12)" }}
          transition="all 0.2s"
          onClick={onExchange}
          border="1px solid #f0f0f0"
          opacity={0.7}
        >
          <Icon as={FiRefreshCw} fontSize="24px" color="kalupay.600" mb={2} />
          <Text fontSize="sm" fontWeight="700" color="#1a1a1a">
            Exchange
          </Text>
          <Text fontSize="xs" color="#999">
            Soon
          </Text>
        </Box>
      </Tooltip>

      <Tooltip label="View blockchain address" placement="top">
        <Box
          bg="white"
          borderRadius="16px"
          p={4}
          boxShadow="0 2px 8px rgba(0,0,0,0.05)"
          cursor="pointer"
          _hover={{ boxShadow: "0 8px 16px rgba(0,166,81,0.12)" }}
          transition="all 0.2s"
          onClick={onAddress}
          border="1px solid #f0f0f0"
        >
          <Icon as={FiCopy} fontSize="24px" color="kalupay.600" mb={2} />
          <Text fontSize="sm" fontWeight="700" color="#1a1a1a">
            Address
          </Text>
          <Text fontSize="xs" color="#999">
            Blockchain
          </Text>
        </Box>
      </Tooltip>
    </Grid>
  );
};
