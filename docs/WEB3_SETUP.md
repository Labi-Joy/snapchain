# Web3 Setup Guide

This guide explains how to set up Web3 wallet connectivity using Reown (formerly WalletConnect).

## 1. Get a Reown Project ID

1. Go to [https://cloud.reown.com](https://cloud.reown.com)
2. Sign up or log in to your account
3. Create a new project
4. Copy your Project ID

## 2. Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Add your Reown Project ID:
   ```env
   NEXT_PUBLIC_REOWN_PROJECT_ID=your-actual-project-id-here
   ```

## 3. Supported Wallets

The Reown AppKit supports all major Ethereum wallets:

- **MetaMask** - Browser extension and mobile
- **WalletConnect** - 300+ wallet apps
- **Coinbase Wallet** - Browser extension and mobile
- **Trust Wallet** - Mobile wallet
- **Ledger** - Hardware wallet
- **Trezor** - Hardware wallet
- And many more...

## 4. Supported Networks

Currently configured networks:
- **Ethereum Mainnet** (Chain ID: 1)
- **Sepolia Testnet** (Chain ID: 11155111)

To add more networks, edit `src/lib/web3.ts`:

```typescript
import { polygon, arbitrum } from '@reown/appkit/networks'

const networks: [AppKitNetwork, ...AppKitNetwork[]] = [
  mainnet,
  sepolia,
  polygon,    // Add Polygon
  arbitrum    // Add Arbitrum
]
```

## 5. Testing Wallet Connection

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:3000
3. Click "Connect Wallet" button
4. Select your preferred wallet
5. Approve the connection

## 6. Development vs Production

### Development
- Uses demo project ID if none provided
- Shows warnings in console (expected)
- Full functionality available

### Production
- **Must** have real Reown Project ID
- No warnings
- Analytics enabled
- Rate limiting applied

## 7. Common Issues

### "HTTP status code: 403"
This happens when using the demo project ID. It's expected and doesn't break functionality.

### Wallet not connecting
1. Check that your Project ID is correct
2. Ensure you're on a supported network
3. Try refreshing the page
4. Check browser console for errors

### TypeScript errors
Make sure you're importing the correct types:
```typescript
import { type AppKitNetwork } from '@reown/appkit/networks'
```

## 8. Security Considerations

- Never commit your Project ID to version control
- Use environment variables for sensitive data
- Consider using different Project IDs for development/staging/production
- Enable rate limiting in production

## 9. Next Steps

After wallet connection is working:
1. Implement user authentication
2. Add transaction functionality
3. Handle network switching
4. Add wallet balance display
5. Implement smart contract interactions