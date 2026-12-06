import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const avenirFallback = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-avenir-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nigeria UHC Forum",
  description:
    "Empowering women to achieve and thrive — get skills, jobs, and confidence through practical workshops, internships, fellowships, and community events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={avenirFallback.variable}>
      <body className="antialiased selection:bg-uhc-periwinkle selection:text-uhc-deep-indigo">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
