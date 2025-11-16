import "./globals.css";
import { TRPCProvider } from "./api/trpc/client";
import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { SessionProvider } from "next-auth/react";
import { auth } from "./_lib/auth";
export const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "BookHub - Reviews & Ratings",
  description:
    "Discover, review, and share your favorite books with a community of readers",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  return (
    <SessionProvider session={session}>
      <html lang="en" className="">
        <body
          className={`${geistMono.className} ${geist.className} antialiased`}
        >
          <TRPCProvider>
            <Navigation />
            {children}
          </TRPCProvider>
        </body>
      </html>
    </SessionProvider>
  );
}
