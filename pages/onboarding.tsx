import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Button,
  Progress,
  Icon,
  useToast,
} from "@chakra-ui/react";
import { ConnectButton } from "thirdweb/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useActiveAccount } from "thirdweb/react";
import { FiCheck, FiChevronRight, FiShield, FiZap, FiGlobe } from "react-icons/fi";

export default function OnboardingPage() {
  const router = useRouter();
  const account = useActiveAccount();
  const toast = useToast();
  const [client, setClient] = useState<any>(null);
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("@/utils/thirdweb").then((module) => {
        setClient(module.getThirdwebClient());
      });
    }
  }, []);

  useEffect(() => {
    if (account) {
      // If wallet is already connected, redirect to wallet page
      router.push("/wallet");
    }
  }, [account, router]);

  const handleNext = () => {
    if (step === 2 && !account) {
      toast({
        title: "Please connect your wallet first",
        status: "warning",
        duration: 3,
        isClosable: true,
      });
      return;
    }
    if (step < 3) {
      setStep(step + 1);
    } else {
      router.push("/wallet");
    }
  };

  const steps = [
    {
      number: 1,
      title: "Welcome to KaluPay",
      description: "The secure, instant way to send money and pay bills with XPHP",
      content: (
        <VStack spacing={8} align="center">
          <Box fontSize="6xl">💚</Box>
          <VStack spacing={4} align="center">
            <Text fontSize="2xl" fontWeight="bold" color="white">
              Welcome to the Future of Payments
            </Text>
            <Text color="gray.300" fontSize="md" maxW="sm" textAlign="center">
              KaluPay uses blockchain technology to make your transactions fast, secure, and borderless.
            </Text>
          </VStack>

          <HStack spacing={6} w="full" justify="center" flexWrap="wrap">
            {[
              { icon: FiZap, label: "Instant", desc: "Seconds, not days" },
              { icon: FiShield, label: "Secure", desc: "Blockchain-backed" },
              { icon: FiGlobe, label: "Global", desc: "24/7 Available" },
            ].map((item) => (
              <VStack key={item.label} align="center" spacing={2} p={4} bg="rgba(0, 166, 81, 0.05)" borderRadius="lg" border="1px solid rgba(0, 166, 81, 0.2)">
                <Icon as={item.icon} fontSize="2xl" color="gcash.500" />
                <Text fontWeight="600" color="white">
                  {item.label}
                </Text>
                <Text fontSize="xs" color="gray.400">
                  {item.desc}
                </Text>
              </VStack>
            ))}
          </HStack>
        </VStack>
      ),
    },
    {
      number: 2,
      title: "Connect Your Wallet",
      description: "Securely connect your wallet to get started",
      content: (
        <VStack spacing={8} align="center">
          <Box fontSize="5xl">🔐</Box>
          <VStack spacing={4} align="center">
            <Text fontSize="2xl" fontWeight="bold" color="white">
              {account ? "Wallet Connected!" : "Connect Your Wallet"}
            </Text>
            <Text color="gray.300" fontSize="md" maxW="sm" textAlign="center">
              {account
                ? `Your wallet is ready. Address: ${account.address?.slice(0, 10)}...`
                : "Choose your preferred wallet provider below. Your funds are always under your control."}
            </Text>
          </VStack>

            {!account && client && (
            <Box
              bg="rgba(0, 30, 20, 0.4)"
              border="1px solid rgba(0, 166, 81, 0.2)"
              borderRadius="lg"
              p={6}
              w="full"
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <ConnectButton client={client} />
            </Box>
            )}

            {account && (
            <Box bg="rgba(0, 166, 81, 0.1)" border="1px solid rgba(0, 166, 81, 0.3)" borderRadius="lg" p={6} w="full">
              <HStack spacing={4}>
                <Icon as={FiCheck} color="gcash.500" fontSize="2xl" />
                <VStack align="flex-start" spacing={1}>
                  <Text fontWeight="600" color="white">
                    Connected
                  </Text>
                  <Text fontSize="sm" color="gray.300" fontFamily="monospace">
                    {account.address}
                  </Text>
                </VStack>
              </HStack>
            </Box>
          )}
        </VStack>
      ),
    },
    {
      number: 3,
      title: "Ready to Go!",
      description: "Your wallet is set up and ready to use",
      content: (
        <VStack spacing={8} align="center">
          <Box fontSize="6xl">🎉</Box>
          <VStack spacing={4} align="center">
            <Text fontSize="2xl" fontWeight="bold" color="white">
              You're All Set!
            </Text>
            <Text color="gray.300" fontSize="md" maxW="sm" textAlign="center">
              Your wallet is now ready. Start sending money, receiving payments, and paying bills instantly with XPHP.
            </Text>
          </VStack>

          <VStack spacing={3} w="full" align="stretch">
            {[
              "Send and receive XPHP instantly",
              "Pay bills with a single tap",
              "Track your balance in real-time",
              "Secure blockchain protection",
            ].map((item) => (
              <HStack key={item} spacing={4} bg="rgba(0, 166, 81, 0.05)" p={4} borderRadius="lg" border="1px solid rgba(0, 166, 81, 0.2)">
                <Icon as={FiCheck} color="gcash.500" fontSize="lg" />
                <Text color="white" fontSize="sm">
                  {item}
                </Text>
              </HStack>
            ))}
          </VStack>
        </VStack>
      ),
    },
  ];

  const currentStep = steps[step - 1];

  return (
    <Box minH="100vh" bgGradient="linear(to-br, #0a3a0a, #1a5a1a)" pt={8} pb={16}>
      <Container maxW="container.sm">
        {/* Header */}
        <VStack spacing={8} align="stretch">
          {/* Progress */}
          <VStack spacing={2} align="flex-start">
            <HStack justify="space-between" w="full">
              <Text fontSize="sm" color="gray.400">
                Step {step} of 3
              </Text>
              <Text fontSize="sm" color="gcash.500" fontWeight="600">
                {Math.round((step / 3) * 100)}%
              </Text>
            </HStack>
            <Progress
              value={(step / 3) * 100}
              size="sm"
              colorScheme="green"
              bg="rgba(0, 0, 0, 0.3)"
              borderRadius="full"
              sx={{
                "& > div": {
                  background: "linear-gradient(90deg, #00a651, #1abc9c)",
                },
              }}
            />
          </VStack>

          {/* Main Content */}
          <VStack spacing={8} align="stretch" py={8}>
            {/* Step Indicator */}
            <HStack spacing={3} justify="center">
              {steps.map((s) => (
                <Box
                  key={s.number}
                  w={10}
                  h={10}
                  borderRadius="full"
                  bg={step >= s.number ? "gcash.600" : "rgba(0, 166, 81, 0.2)"}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  fontWeight="bold"
                  color={step >= s.number ? "white" : "gray.500"}
                  transition="all 0.3s ease"
                  cursor="pointer"
                  onClick={() => step >= s.number && setStep(s.number)}
                  _hover={{ transform: step >= s.number ? "scale(1.1)" : "none" }}
                >
                  {step > s.number ? <Icon as={FiCheck} /> : s.number}
                </Box>
              ))}
            </HStack>

            {/* Content Card */}
            <Box
              bg="rgba(0, 30, 20, 0.6)"
              backdropFilter="blur(10px)"
              border="1px solid rgba(0, 166, 81, 0.2)"
              borderRadius="2xl"
              p={12}
              minH="400px"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <VStack spacing={8} w="full" align="center">
                <VStack spacing={2} align="center">
                  <Text fontSize="sm" color="gcash.500" fontWeight="600" textTransform="uppercase" letterSpacing="1px">
                    Step {currentStep.number}
                  </Text>
                  <Text fontSize="3xl" fontWeight="bold" color="white" textAlign="center">
                    {currentStep.title}
                  </Text>
                  <Text color="gray.400" fontSize="sm" textAlign="center">
                    {currentStep.description}
                  </Text>
                </VStack>

                {currentStep.content}
              </VStack>
            </Box>

            {/* Navigation */}
            <HStack spacing={4} justify="center" pt={4}>
              <Button
                variant="outline"
                borderColor="gcash.500"
                color="gcash.500"
                _hover={{ bg: "rgba(0, 166, 81, 0.1)" }}
                isDisabled={step === 1}
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
              <Button
                bg="gcash.600"
                color="white"
                _hover={{ bg: "gcash.700" }}
                rightIcon={<FiChevronRight />}
                onClick={handleNext}
                isDisabled={step === 2 && !account}
              >
                {step === 3 ? "Enter Dashboard" : "Next"}
              </Button>
            </HStack>
          </VStack>

          {/* Footer Info */}
          <Box
            bg="rgba(0, 166, 81, 0.05)"
            border="1px solid rgba(0, 166, 81, 0.2)"
            borderRadius="lg"
            p={4}
            textAlign="center"
          >
            <Text fontSize="xs" color="gray.400">
              💡 Your wallet is secured by blockchain technology. Only you control your funds.
            </Text>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
