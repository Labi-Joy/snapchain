# SnapChain - Decentralized Messaging dApp

A privacy-focused messaging dApp that brings Snapchat's ephemeral messaging experience onchain, with automatic message deletion, blockchain-verified privacy, and gamified NFT filter collection.

## 🚀 Features

- **Privacy-First:** Messages automatically delete after viewing/time limit
- **Decentralized:** No central server storing your conversations
- **Transparent:** Blockchain verification of message deletion
- **Gamified:** Unlock exclusive NFT filters through engaging tasks and challenges
- **Collectible:** Build a unique filter library that showcases your achievements
- **Familiar UX:** Snapchat-inspired interface optimized for crypto users

## 🛠 Tech Stack

- **Frontend:** Next.js 15, React 18, TypeScript, TailwindCSS
- **Web3:** Reown (WalletConnect), ethers/viem
- **Smart Contracts:** Solidity
- **Blockchain:** Ethereum (with multi-chain support)

## 📁 Project Structure

```
snapchain/
├── src/
│   ├── app/
│   │   ├── filters/          # Filter gallery and management
│   │   ├── tasks/           # Task dashboard
│   │   ├── camera/          # Camera interface with filters
│   │   └── ...
│   ├── components/
│   │   ├── Filters/         # Filter-related components
│   │   ├── Tasks/           # Task-related components
│   │   ├── Camera/          # Camera components
│   │   └── ...
│   └── lib/
│       ├── filters/         # Filter engine and utilities
│       ├── tasks/           # Task verification and tracking
│       └── ...
├── contracts/
│   └── src/
│       ├── FilterNFT.sol    # NFT filter smart contract
│       ├── TaskOracle.sol   # Task verification oracle
│       └── ...
└── public/
    └── filters/
        ├── shaders/         # WebGL shaders
        ├── assets/          # Filter assets
        └── thumbnails/      # Filter previews
``

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

---

**Status:** 🚧 Currently in active development
