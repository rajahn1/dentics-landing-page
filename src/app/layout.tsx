import type { Metadata } from "next";
import { Inter, Ubuntu } from "next/font/google";
import "./globals.css";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const ubuntuSans = Ubuntu({
  weight: "500",
  variable: "--font-ubuntu-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dentics Landing Page",
  description: `Oferecemos serviços odontológicos de
         alta qualidade.Agende sua consulta e cuide do seu sorriso conosco.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${interSans.variable} ${ubuntuSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
