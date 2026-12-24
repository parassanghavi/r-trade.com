import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://r-trade.net"),
  title: "R-Trade | Website coming soon",
  description: "The R-Trade website is coming soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sourceSans.variable} antialiased`}>
      <body className="bg-brand-dark font-sans text-white">{children}</body>
    </html>
  );
}
