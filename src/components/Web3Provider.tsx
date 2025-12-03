'use client'

import { ReactNode } from 'react'
import { appKit } from '@/lib/web3'

interface Web3ProviderProps {
  children: ReactNode
}

export default function Web3Provider({ children }: Web3ProviderProps) {
  return (
    <>
      {children}
    </>
  )
}

// Note: The appKit instance is automatically initialized when imported
// and provides the Web3 context globally across the app