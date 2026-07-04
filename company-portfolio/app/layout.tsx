import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONOMEX | Advanced Robotics Portfolio",
  description: "Advanced robotics solutions built for the future of automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
