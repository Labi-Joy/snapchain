import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SnapChain - Decentralized Messaging",
  description: "A privacy-focused messaging dApp with ephemeral messages and NFT filters",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
