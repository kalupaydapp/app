# 💚 KaluPay - Blockchain-Powered Digital Wallet (WIP)

A modern, secure digital wallet application built on blockchain technology, enabling instant global payments and financial freedom. KaluPay combines the power of Web3 with the simplicity of traditional banking.

## 🌟 Features

- **Instant Transfers**: Send and receive money globally in seconds powered by blockchain technology
- **Bank-Level Security**: Military-grade AES-256 encryption with multi-signature blockchain authentication
- **Global Reach**: Send money worldwide with zero geographic restrictions
- **Low Fees**: Transparent pricing with minimal transaction costs
- **Visa Debit Card**: KaluPay Card for seamless payments at 80M+ merchants
- **Full Transparency**: See every transaction on the blockchain in real-time
- **24/7 Support**: Round-the-clock customer support
- **Zero-Knowledge Proofs**: Advanced privacy protection for transactions

## 🏗️ Tech Stack

### Frontend Framework
- **Next.js 14**: React framework with TypeScript support
- **React 18**: UI library with hooks and modern features
- **TypeScript**: Type-safe JavaScript development

### Blockchain & Web3
- **Thirdweb v5**: Web3 SDK for blockchain interactions
- **Base Network**: Ethereum Layer 2 solution for fast, low-cost transactions
- **Ethers.js v6**: Ethereum utilities and contract interactions

### UI & Styling
- **Chakra UI**: Component library for beautiful, accessible interfaces
- **Emotion**: CSS-in-JS styling solution
- **Framer Motion**: Animation and motion libraries
- **React Icons**: Comprehensive icon library

## 📁 Project Structure

```
app/
├── pages/                      # Next.js pages
│   ├── _app.tsx               # App wrapper with theme & providers
│   ├── _document.tsx          # HTML document structure
│   ├── index.tsx              # Home page
│   ├── landing.tsx            # Landing page with features
│   ├── onboarding.tsx         # User onboarding flow
│   └── wallet.tsx             # Main wallet dashboard
├── components/                # React components
│   ├── WalletHeader.tsx       # Wallet header with balance
│   ├── CardSection.tsx        # Virtual card display
│   ├── TransactionModals.tsx  # Transaction dialogs
│   ├── TransactionsSection.tsx# Transaction history
│   ├── QuickActions.tsx       # Quick action buttons
│   ├── AddressCard.tsx        # Address display card
│   └── SecurityBanners.tsx    # Security notifications
├── utils/                     # Utility functions
│   ├── thirdweb.ts           # Thirdweb configuration
│   ├── thirdweb-client.ts    # Thirdweb client setup
│   ├── thirdweb-v5.ts        # Thirdweb v5 utilities
│   ├── thirdwebClient.ts     # Client instance
│   ├── contracts.ts          # Contract interactions
│   ├── hooks.ts              # Custom React hooks
│   └── clientOnly.tsx        # Client-side rendering helper
├── styles/                    # Global styles
│   └── globals.css           # CSS custom properties
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript configuration
├── next.config.js            # Next.js configuration
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v16 or higher
- **npm** or **yarn**: Package manager
- **.env.local**: Environment configuration file

### Installation

1. Clone the repository:
```bash
git clone https://github.com/kalupaydapp/app.git
cd app
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env.local` file in the root directory with the following variables:
```env
NEXT_PUBLIC_TOKEN_ADDRESS=<XPHP Token Contract Address>
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=<Your Thirdweb Client ID>
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build for production:
```bash
npm run build
npm start
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## 📖 Usage

### User Flow

1. **Landing Page** (`/`): Marketing page showcasing features
2. **Onboarding** (`/onboarding`): User registration and wallet connection
   - If wallet already connected → Redirects to `/wallet`
   - If no wallet → Shows onboarding steps
3. **Wallet** (`/wallet`): Main dashboard with:
   - Balance display
   - Virtual card interface
   - Transaction history
   - Quick actions (Send, Receive, Pay Bills, Deposit, Withdraw)

### Key Components

#### WalletHeader
Displays user's connected wallet address and balance information

#### CardSection
Shows the digital card with balance, card number, cardholder info, and expiry

#### TransactionsSection
Displays transaction history with details

#### QuickActions
Four main action buttons:
- Send money to others
- Receive money from contacts
- Pay bills
- Deposit funds

#### SecurityBanners
Security alerts and fraud monitoring notifications

## 🔒 Security Features

- **Multi-Signature Authentication**: Blockchain-based multi-signature verification
- **Military-Grade Encryption**: AES-256 encryption for sensitive data
- **Zero-Knowledge Proofs**: Privacy-preserving verification
- **Fraud Monitoring**: 24/7 fraud detection and prevention
- **Smart Contracts**: Audited and secure contract interactions

## 🎨 Theme Configuration

The application uses a custom GCash-inspired color theme:

```typescript
colors: {
  gcash: {
    50: "#f0f9f4",
    100: "#d4f1e0",
    200: "#a8e6c5",
    300: "#7ddaa6",
    400: "#51cc87",
    500: "#00a651",
    600: "#00873a",    // Primary
    700: "#006b2f",
    800: "#004d24",
    900: "#032f19",
  }
}
```

## 🔌 Blockchain Integration

### Supported Networks
- **Base Network**: Primary network for transactions

### Contract Interactions
- XPHP Token transfers
- Wallet balance queries
- Transaction validation
- Smart contract execution

### Thirdweb Integration
- Wallet connection (MetaMask, WalletConnect, Coinbase)
- Contract reading and writing
- Account abstraction support

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧪 Testing

Future testing setup with Jest and React Testing Library

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Chakra UI Documentation](https://chakra-ui.com/docs)
- [Thirdweb Documentation](https://docs.thirdweb.com)
- [Base Network Documentation](https://docs.base.org)
- [Ethers.js Documentation](https://docs.ethers.org)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details

## 🔗 Links

- **Website**: https://kalupay.app
- **Documentation**: https://docs.kalupay.app
- **GitHub**: https://github.com/kalupaydapp/app
- **Base Network**: https://base.org

## 🚨 Disclaimer

KaluPay is a blockchain-based financial application. Users are responsible for maintaining their private keys and account security. Always verify transaction details before confirmation.

## 📞 Support

For support, questions, or feature requests:
- GitHub Issues: [Create an issue](https://github.com/kalupaydapp/app/issues)
- Email: support@kalupay.app
- Twitter: [@KaluPayApp](https://twitter.com/KaluPayApp)

---

**Made with 💚 by the KaluPay Team**