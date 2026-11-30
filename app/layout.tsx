import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactPopup from "@/components/ContactPopup";

export const metadata: Metadata = {
  title: "Byte Brilliance Tech",
  description: "An IT Company",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <ContactPopup />
      </body>
    </html>
  );
}
