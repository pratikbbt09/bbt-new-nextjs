import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import ContactMap from "@/components/contact/ContactMap";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Us | Byte Brilliance Tech"
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <ContactMap />
    </>
  );
}