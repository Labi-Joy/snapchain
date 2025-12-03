import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { mainnet, sepolia, type AppKitNetwork } from '@reown/appkit/networks'

// 1. Get projectId from https://cloud.reown.com
const projectId = process.env.NEXT_PUBLIC_REOWN_PROJECT_ID || 'demo-project-id'

// 2. Set the networks with proper typing
const networks: [AppKitNetwork, ...AppKitNetwork[]] = [mainnet, sepolia]

// 3. Create a metadata object - optional
const metadata = {
  name: 'SnapChain',
  description: 'Decentralized Snapchat meets Web3',
  url: 'https://snapchain.app', // origin must match your domain & subdomain
  icons: ['/icon.svg']
}

// 4. Create Ethers adapter
const ethersAdapter = new EthersAdapter()

// 5. Create the AppKit instance
export const appKit = createAppKit({
  adapters: [ethersAdapter],
  networks,
  metadata,
  projectId,
  features: {
    analytics: true // Optional - defaults to your Cloud configuration
  }
})

export { projectId }