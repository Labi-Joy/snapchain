export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500">
      <div className="min-h-screen bg-black/20 backdrop-blur-sm">
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
          <div className="max-w-4xl space-y-8">
            {/* Logo/Brand */}
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                SnapChain
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-medium">
                Decentralized Snapchat meets Web3
              </p>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="text-3xl mb-3">🔐</div>
                <h3 className="text-lg font-semibold mb-2">Privacy First</h3>
                <p className="text-sm text-white/80">Messages automatically delete after viewing</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="text-3xl mb-3">🎨</div>
                <h3 className="text-lg font-semibold mb-2">NFT Filters</h3>
                <p className="text-sm text-white/80">Unlock exclusive filters by completing tasks</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="text-3xl mb-3">⛓️</div>
                <h3 className="text-lg font-semibold mb-2">On-Chain</h3>
                <p className="text-sm text-white/80">Blockchain-verified message deletion</p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12">
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
                Connect Wallet to Start
              </button>
            </div>

            {/* Status */}
            <div className="mt-8 text-sm text-white/60">
              🚧 Currently in development - Building the future of private messaging
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
