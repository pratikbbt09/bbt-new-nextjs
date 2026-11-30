import type { Metadata } from "next";
import HeroSlider from "@/components/portfolio/HeroSlider";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio | Byte Brilliance Tech",
};

export default function PortfolioPage() {
  return (
    <div className="hero-scroll-section">
      <HeroSlider />
    </div>
  );
}