import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Feminist — Women’s Empowerment",
  description:
    "Empowering women to achieve and thrive — get skills, jobs, and confidence through practical workshops, internships, fellowships, and community events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#FFA5C8] selection:text-[#760533]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
