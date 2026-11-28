import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Radisav Savkovic | Senior Full-stack JavaScript Developer",
  description:
    "Portfolio of Radisav Savkovic, a Senior Full-stack JavaScript Developer working with React, Next.js and Node.js since 2017 — SAP BTP, Neste, Tesco Bank and Howdens Joinery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
