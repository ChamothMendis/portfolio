import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name — Software Engineer",
  description: "Undergraduate Software Engineering student. Crafting digital experiences.",
  openGraph: {
    title: "Your Name — Software Engineer",
    description: "Crafting digital experiences that feel alive.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
