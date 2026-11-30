import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import Essence from "@/components/about/Essence";
import Philosophy from "@/components/about/Philosophy";
import Collective from "@/components/about/Collective";
import Collaboration from "@/components/about/Collaboration";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Us | Byte Brilliance Tech",
};

export default function AboutPage() {
  return (
    <div className="about-page">
      <AboutHero />
      <Essence />
      <Philosophy />
      <Collective />
      <Collaboration />
    </div>
  );
}