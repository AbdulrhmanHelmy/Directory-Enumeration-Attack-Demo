import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechNova Solutions Portal",
  description: "Internal system for TechNova Solutions (Cybersecurity Demo)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 font-sans">{children}</body>
    </html>
  );
}
