import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI WebContainer App",
  description: "Generate and run code with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Removed <React.StrictMode> wrapper */}
        {children}
      </body>
    </html>
  );
}
