import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wijaya Pratama | Full-Stack, Data & AI",
  description:
    "Explore Wijaya Pratama's work in full-stack development, workflow automation, data analytics, and applied AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
