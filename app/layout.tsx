import type { Metadata } from "next";
import "./globals.css";
import { PrivyAuthProvider } from "@/components/providers/PrivyProvider";

export const metadata: Metadata = {
  title: "Pokemon TCG Master Set Tracker",
  description: "Track your Pokemon TCG Master Set collection progress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <PrivyAuthProvider>
          {children}
        </PrivyAuthProvider>
      </body>
    </html>
  );
}
