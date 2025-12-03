'use client'

import { useState } from 'react'
import { appKit } from '@/lib/web3'

export default function ConnectWallet() {
  const [isLoading, setIsLoading] = useState(false)

  const handleConnect = async () => {
    try {
      setIsLoading(true)
      await appKit.open()
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isLoading}
      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
          Connecting...
        </div>
      ) : (
        'Connect Wallet'
      )}
    </button>
  )
}