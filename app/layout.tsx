import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yoloinvestment.community"),
  title: "YOLO Investment Community",
  description:
    "Komunitas premium Telegram untuk insight saham Indonesia, US Stocks, dan Crypto.",
  openGraph: {
    title: "YOLO Investment Community",
    description:
      "Komunitas premium Telegram untuk insight saham Indonesia, US Stocks, dan Crypto.",
    images: ["/yolo-logo.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
