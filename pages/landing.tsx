import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Grid,
  SimpleGrid,
  Flex,
  Image,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import {
  FiArrowRight,
  FiZap,
  FiShield,
  FiGlobe,
  FiTrendingUp,
  FiPhone,
  FiCreditCard,
  FiEye,
  FiLock,
  FiCheckCircle,
  FiDownload,
  FiTwitter,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

export default function LandingPage() {
  const router = useRouter();

  const features = [
    {
      icon: FiZap,
      title: "Instant Transfers",
      description: "Send and receive money in seconds, powered by blockchain technology",
    },
    {
      icon: FiShield,
      title: "Bank-Level Security",
      description: "Your funds protected by military-grade encryption and smart contracts",
    },
    {
      icon: FiGlobe,
      title: "Global Reach",
      description: "Send money worldwide with zero geographic restrictions",
    },
    {
      icon: FiTrendingUp,
      title: "Low Fees",
      description: "Transparent pricing with minimal transaction costs",
    },
    {
      icon: FiCreditCard,
      title: "Visa Debit Card",
      description: "KaluPay Card for seamless payments at 80M+ merchants",
    },
    {
      icon: FiEye,
      title: "Full Transparency",
      description: "See every transaction on the blockchain in real-time",
    },
  ];

  const stats = [
    { number: "$2.5B+", label: "Total Volume" },
    { number: "500K+", label: "Active Users" },
    { number: "150+", label: "Countries" },
    { number: "24/7", label: "Support" },
  ];

  const steps = [
    {
      number: "01",
      title: "Create Account",
      description: "Sign up with your email and secure your account in 2 minutes",
    },
    {
      number: "02",
      title: "Connect Wallet",
      description: "Link your crypto wallet or create a new one powered by Base Network",
    },
    {
      number: "03",
      title: "Start Trading",
      description: "Begin sending, receiving, and managing your digital assets instantly",
    },
  ];

  return (
    <Box minH="100vh" bg="white">
      {/* Navigation */}
      <Box
        bg="rgba(255, 255, 255, 0.95)"
        borderBottom="1px solid #f0f0f0"
        py={4}
        position="sticky"
        top={0}
        zIndex={50}
        backdropFilter="blur(10px)"
      >
        <Container maxW="container.lg" px={[4, 8]}>
          <Flex justify="space-between" align="center">
            <HStack spacing={2}>
              <Text fontSize="3xl">💚</Text>
              <Text fontSize="2xl" fontWeight="900" color="gcash.600">
                KaluPay
              </Text>
            </HStack>
            <HStack spacing={4} display={["none", "none", "flex"]}>
              <Button variant="ghost" size="sm" color="#666" fontWeight="600">
                Features
              </Button>
              <Button variant="ghost" size="sm" color="#666" fontWeight="600">
                Security
              </Button>
              <Button variant="ghost" size="sm" color="#666" fontWeight="600">
                Docs
              </Button>
            </HStack>
            <Button
              size="md"
              bg="gcash.600"
              color="white"
              fontWeight="700"
              borderRadius="10px"
              rightIcon={<FiArrowRight size={16} />}
              _hover={{ bg: "gcash.700" }}
              onClick={() => router.push("/onboarding")}
            >
              Get Started
            </Button>
          </Flex>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box bg="linear-gradient(135deg, #f8f9fa 0%, #f0f9f4 100%)" py={[12, 20]} borderBottom="1px solid #e0e0e0">
        <Container maxW="container.lg" px={[4, 8]}>
          <Flex align="center" justify="center">
            <Grid templateColumns={["1fr", "1fr", "1fr 1fr"]} gap={[8, 12]} w="full">
            <VStack align={["center", "center", "flex-start"]} spacing={6}>
              <VStack align={["center", "center", "flex-start"]} spacing={4}>
                <Box bg="#f0f9f4" px={4} py={2} borderRadius="20px" border="1px solid #d0e8dd">
                  <Text fontSize="sm" fontWeight="700" color="gcash.600">
                    ✨ Blockchain-Powered Digital Wallet
                  </Text>
                </Box>
                <Text
                  fontSize={["3xl", "4xl", "5xl"]}
                  fontWeight="900"
                  color="#1a1a1a"
                  lineHeight="1.1"
                  textAlign={["center", "center", "left"]}
                >
                  The Future of Financial Freedom
                </Text>
                <Text
                  fontSize={["md", "lg"]}
                  color="#666"
                  lineHeight="1.6"
                  textAlign={["center", "center", "left"]}
                >
                  Send money globally, instantly, and securely. KaluPay combines the power of blockchain with the simplicity of traditional banking.
                </Text>
              </VStack>

              <HStack spacing={4} justify={["center", "center", "flex-start"]} pt={4} w="full" flexWrap={["wrap", "wrap", "nowrap"]}>
                <Button
                  size="lg"
                  bg="gcash.600"
                  color="white"
                  fontWeight="700"
                  borderRadius="12px"
                  px={8}
                  _hover={{ bg: "gcash.700", transform: "translateY(-2px)" }}
                  transition="all 0.2s"
                  onClick={() => router.push("/onboarding")}
                >
                  Create Account Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  borderColor="gcash.600"
                  color="gcash.600"
                  fontWeight="700"
                  borderRadius="12px"
                  px={8}
                  _hover={{ bg: "#f0f9f4" }}
                >
                  Watch Demo
                </Button>
              </HStack>

              <HStack spacing={6} pt={4} fontSize="sm" color="#999" justify={["center", "center", "flex-start"]}>
                <HStack spacing={2}>
                  <Icon as={FiCheckCircle} color="gcash.600" />
                  <Text>No credit card needed</Text>
                </HStack>
                <HStack spacing={2}>
                  <Icon as={FiCheckCircle} color="gcash.600" />
                  <Text>Takes 2 minutes</Text>
                </HStack>
              </HStack>
            </VStack>

            {/* Hero Card Visual */}
            <Flex justify="center" align="center" display={["none", "none", "flex"]}>
              <Box
                bg="linear-gradient(135deg, #00873a 0%, #00a651 50%, #1abc9c 100%)"
                borderRadius="24px"
                p={8}
                color="white"
                boxShadow="0 30px 60px rgba(0, 166, 81, 0.3)"
                position="relative"
                minH="480px"
                w="full"
                maxW="380px"
              >
                <Box position="absolute" top="-40%" right="-20%" w="400px" h="400px" borderRadius="full" bg="rgba(255, 255, 255, 0.1)" zIndex={0} />
                <Box position="absolute" bottom="-30%" left="-10%" w="300px" h="300px" borderRadius="full" bg="rgba(255, 255, 255, 0.08)" zIndex={0} />

                <VStack spacing={8} position="relative" zIndex={1} align="stretch" h="full" justify="space-between">
                  <HStack justify="space-between" align="flex-start">
                    <VStack align="flex-start" spacing={1}>
                      <Text fontSize="xs" opacity={0.8}>
                        BALANCE
                      </Text>
                      <Text fontSize="3xl" fontWeight="900">
                        PHP 25,500
                      </Text>
                    </VStack>
                    <Icon as={FiZap} fontSize="32px" opacity={0.9} />
                  </HStack>

                  <VStack align="flex-start" spacing={1}>
                    <Text fontSize="xs" opacity={0.8}>
                      CARD NUMBER
                    </Text>
                    <Text fontSize="lg" fontFamily="monospace" fontWeight="700" letterSpacing="2px">
                      4532 • • • • • • • • 8901
                    </Text>
                  </VStack>

                  <HStack justify="space-between" align="flex-end">
                    <VStack align="flex-start" spacing={0}>
                      <Text fontSize="xs" opacity={0.7}>
                        CARDHOLDER
                      </Text>
                      <Text fontSize="sm" fontWeight="700">
                        YOUR NAME
                      </Text>
                    </VStack>
                    <VStack align="flex-end" spacing={0}>
                      <Text fontSize="xs" opacity={0.7}>
                        EXPIRES
                      </Text>
                      <Text fontSize="sm" fontWeight="700">
                        12/28
                      </Text>
                    </VStack>
                  </HStack>
                </VStack>

                <Box position="absolute" top={8} right={8} fontSize="3xl" zIndex={2}>
                  ◆
                </Box>
              </Box>
            </Flex>
            </Grid>
          </Flex>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box py={12} bg="white">
        <Container maxW="container.lg" px={[4, 8]}>
          <SimpleGrid columns={[2, 2, 4]} spacing={[6, 8]}>
            {stats.map((stat, idx) => (
              <VStack key={idx} spacing={2} textAlign="center">
                <Text fontSize={["2xl", "3xl"]} fontWeight="900" color="gcash.600">
                  {stat.number}
                </Text>
                <Text fontSize={["xs", "sm"]} color="#999" fontWeight="600">
                  {stat.label}
                </Text>
              </VStack>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box py={[12, 20]} bg="#f8f9fa">
        <Container maxW="container.lg" px={[4, 8]}>
          <VStack spacing={12} align="stretch">
            <VStack spacing={4} textAlign="center">
              <Text fontSize={["2xl", "3xl", "4xl"]} fontWeight="900" color="#1a1a1a">
                Everything You Need
              </Text>
              <Text fontSize={["md", "lg"]} color="#666" maxW="600px" mx="auto">
                A complete digital wallet solution with cutting-edge blockchain technology and traditional banking convenience
              </Text>
            </VStack>

            <SimpleGrid columns={[1, 2, 3]} spacing={8}>
              {features.map((feature, idx) => (
                <Box
                  key={idx}
                  bg="white"
                  borderRadius="16px"
                  p={6}
                  boxShadow="0 2px 8px rgba(0,0,0,0.05)"
                  border="1px solid #f0f0f0"
                  transition="all 0.3s"
                  _hover={{
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(0,166,81,0.12)",
                    borderColor: "gcash.600",
                  }}
                >
                  <Icon as={feature.icon} fontSize="32px" color="gcash.600" mb={4} />
                  <Text fontSize="lg" fontWeight="700" color="#1a1a1a" mb={2}>
                    {feature.title}
                  </Text>
                  <Text fontSize="sm" color="#666" lineHeight="1.6">
                    {feature.description}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* How It Works */}
      <Box py={[12, 20]} bg="white">
        <Container maxW="container.lg" px={[4, 8]}>
          <VStack spacing={12} align="stretch">
            <VStack spacing={4} textAlign="center">
              <Text fontSize={["2xl", "3xl", "4xl"]} fontWeight="900" color="#1a1a1a">
                Get Started in 3 Steps
              </Text>
              <Text fontSize={["md", "lg"]} color="#666" maxW="600px" mx="auto">
                Set up your KaluPay account and start managing your digital assets in minutes
              </Text>
            </VStack>

            <Grid templateColumns={["1fr", "1fr", "repeat(3, 1fr)"]} gap={8}>
              {steps.map((step, idx) => (
                <Box key={idx} position="relative">
                  {idx < steps.length - 1 && (
                    <Box
                      position="absolute"
                      top={12}
                      left="calc(50% + 40px)"
                      w="calc(100% - 80px)"
                      h="2px"
                      bg="linear-gradient(90deg, gcash.600 0%, transparent 100%)"
                      display={["none", "none", "block"]}
                    />
                  )}
                  <VStack spacing={4} align={["center", "center", "flex-start"]}>
                    <Box
                      w={24}
                      h={24}
                      bg="linear-gradient(135deg, gcash.600 0%, gcash.700 100%)"
                      borderRadius="50%"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      color="white"
                      fontSize="2xl"
                      fontWeight="900"
                      boxShadow="0 8px 24px rgba(0,166,81,0.25)"
                      zIndex={1}
                    >
                      {step.number}
                    </Box>
                    <VStack align={["center", "center", "flex-start"]} spacing={2}>
                      <Text fontSize="lg" fontWeight="700" color="#1a1a1a">
                        {step.title}
                      </Text>
                      <Text fontSize="sm" color="#666" textAlign={["center", "center", "left"]}>
                        {step.description}
                      </Text>
                    </VStack>
                  </VStack>
                </Box>
              ))}
            </Grid>
          </VStack>
        </Container>
      </Box>

      {/* Security Section */}
      <Box py={[12, 20]} bg="linear-gradient(135deg, #f0f9f4 0%, #e8f5e9 100%)">
        <Container maxW="container.lg" px={[4, 8]}>
          <Flex align="center" justify="center">
            <Grid templateColumns={["1fr", "1fr", "1fr 1fr"]} gap={12} w="full">
            <VStack align={["center", "center", "flex-start"]} spacing={6}>
              <VStack align={["center", "center", "flex-start"]} spacing={4}>
                <Text fontSize={["2xl", "3xl", "4xl"]} fontWeight="900" color="#1a1a1a">
                  Security First
                </Text>
                <Text fontSize={["md", "lg"]} color="#666" textAlign={["center", "center", "left"]}>
                  Your funds are protected by industry-leading security standards and blockchain technology
                </Text>
              </VStack>

              <VStack spacing={3} align={["center", "center", "flex-start"]} w="full">
                {[
                  "Military-grade AES-256 encryption",
                  "Multi-signature blockchain authentication",
                  "Zero-knowledge proof verification",
                  "24/7 fraud monitoring",
                ].map((item, idx) => (
                  <HStack key={idx} spacing={3} justify={["center", "center", "flex-start"]}>
                    <Icon as={FiCheckCircle} color="gcash.600" fontSize="20px" />
                    <Text color="#1a1a1a" fontWeight="500">
                      {item}
                    </Text>
                  </HStack>
                ))}
              </VStack>
            </VStack>

            <Flex justify="center" align="center" display={["none", "none", "flex"]}>
              <Box
                w="full"
                h="300px"
                bg="white"
                borderRadius="16px"
                border="2px solid #d0e8dd"
                display="flex"
                alignItems="center"
                justifyContent="center"
                flexDirection="column"
                gap={4}
              >
                <Icon as={FiLock} fontSize="64px" color="gcash.600" />
                <Text fontSize="sm" color="#666" fontWeight="600">
                  Secured by Base Network
                </Text>
              </Box>
            </Flex>
            </Grid>
          </Flex>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box py={[12, 20]} bg="linear-gradient(135deg, #00873a 0%, #00a651 100%)">
        <Container maxW="container.lg" px={[4, 8]}>
          <VStack spacing={8} textAlign="center" color="white">
            <VStack spacing={4}>
              <Text fontSize={["2xl", "3xl", "4xl"]} fontWeight="900">
                Ready to Take Control?
              </Text>
              <Text fontSize={["md", "lg"]} opacity={0.9} maxW="600px" mx="auto">
                Join thousands of users already experiencing the future of digital finance
              </Text>
            </VStack>

            <HStack spacing={4} justify="center" flexWrap={["wrap", "wrap", "nowrap"]}>
              <Button
                size="lg"
                bg="white"
                color="gcash.600"
                fontWeight="700"
                borderRadius="12px"
                px={8}
                _hover={{ bg: "#f5f5f5" }}
                onClick={() => router.push("/onboarding")}
              >
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                borderColor="white"
                color="white"
                fontWeight="700"
                borderRadius="12px"
                px={8}
                _hover={{ bg: "rgba(255,255,255,0.1)" }}
              >
                Learn More
              </Button>
            </HStack>

            <Text fontSize="sm" opacity={0.8}>
              No credit card required • Takes 2 minutes
            </Text>
          </VStack>
        </Container>
      </Box>

      {/* Footer */}
      <Box bg="#1a1a1a" color="white" py={[8, 12]}>
        <Container maxW="container.lg" px={[4, 8]}>
          <Grid templateColumns={["1fr", "repeat(2, 1fr)", "repeat(4, 1fr)"]} gap={8} mb={8}>
            <VStack align="flex-start" spacing={4}>
              <HStack spacing={2}>
                <Text fontSize="2xl">💚</Text>
                <Text fontSize="xl" fontWeight="900">
                  KaluPay
                </Text>
              </HStack>
              <Text fontSize="sm" color="#999">
                The blockchain-powered digital wallet for the future
              </Text>
            </VStack>

            <VStack align="flex-start" spacing={3}>
              <Text fontWeight="700" fontSize="sm">
                Product
              </Text>
              {["Features", "Pricing", "Security", "API"].map((item) => (
                <Text key={item} fontSize="sm" color="#999" _hover={{ color: "white" }} cursor="pointer">
                  {item}
                </Text>
              ))}
            </VStack>

            <VStack align="flex-start" spacing={3}>
              <Text fontWeight="700" fontSize="sm">
                Company
              </Text>
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <Text key={item} fontSize="sm" color="#999" _hover={{ color: "white" }} cursor="pointer">
                  {item}
                </Text>
              ))}
            </VStack>

            <VStack align={["flex-start", "flex-start", "flex-start"]} spacing={3}>
              <Text fontWeight="700" fontSize="sm">
                Follow
              </Text>
              <HStack spacing={3}>
                <Icon as={FiTwitter} fontSize="18px" cursor="pointer" _hover={{ color: "gcash.600" }} />
                <Icon as={FiGithub} fontSize="18px" cursor="pointer" _hover={{ color: "gcash.600" }} />
                <Icon as={FiLinkedin} fontSize="18px" cursor="pointer" _hover={{ color: "gcash.600" }} />
              </HStack>
            </VStack>
          </Grid>

          <Box borderTop="1px solid #333" pt={8} textAlign="center">
            <Text fontSize="sm" color="#666">
              © 2025 KaluPay. All rights reserved. | Powered by Base Network & Thirdweb
            </Text>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
