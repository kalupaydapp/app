import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { ThirdwebProvider } from "thirdweb/react";
import "../styles/globals.css";

// GCash Mobile Wallet Theme
const theme = extendTheme({
  colors: {
    gcash: {
      50: "#f0f9f4",
      100: "#d4f1e0",
      200: "#a8e6c5",
      300: "#7ddaa6",
      400: "#51cc87",
      500: "#00a651",
      600: "#00873a",
      700: "#006b2f",
      800: "#004d24",
      900: "#032f19",
    },
  },
  styles: {
    global: {
      html: {
        height: "100%",
      },
      body: {
        bg: "white",
        color: "#1a1a1a",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        margin: 0,
        padding: 0,
        height: "100%",
      },
      "#__next": {
        height: "100%",
        display: "flex",
        flexDirection: "column",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: "600",
        borderRadius: "12px",
        transition: "all 0.2s ease",
      },
      variants: {
        solid: {
          bg: "gcash.600",
          color: "white",
          _hover: {
            bg: "gcash.700",
          },
          _active: {
            bg: "gcash.800",
          },
        },
        outline: {
          borderColor: "gcash.600",
          color: "gcash.600",
          _hover: {
            bg: "rgba(0, 166, 81, 0.08)",
          },
        },
        ghost: {
          color: "gcash.600",
          _hover: {
            bg: "rgba(0, 166, 81, 0.1)",
          },
        },
      },
    },
    Input: {
      baseStyle: {
        field: {
          bg: "#f5f5f5",
          borderColor: "#e0e0e0",
          color: "#1a1a1a",
          borderRadius: "12px",
          fontSize: "16px",
          _placeholder: {
            color: "#999",
          },
          _focus: {
            borderColor: "gcash.600",
            boxShadow: "0 0 0 3px rgba(0, 166, 81, 0.1)",
          },
        },
      },
    },
  },
});

function MyApp({ Component, pageProps }: any) {
  return (
    <ChakraProvider theme={theme}>
      <ThirdwebProvider>
        <Component {...pageProps} />
      </ThirdwebProvider>
    </ChakraProvider>
  );
}

export default MyApp;
