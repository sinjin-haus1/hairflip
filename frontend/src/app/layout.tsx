import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MuiWrapper } from "@/lib/wrap-root-element";
import { ApolloWrapper } from "@/lib/apollo-client";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HairFlip — AI Hair Transformation Videos",
  description: "Create stunning hair transformation videos for TikTok, Instagram, and YouTube Shorts with AI-powered styling.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MuiWrapper>
          <ApolloWrapper>{children}</ApolloWrapper>
        </MuiWrapper>
      </body>
    </html>
  );
}
