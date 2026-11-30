import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import BusinessToBrilliance from "@/components/home/BusinessToBrilliance";
import Technology from "@/components/home/Technology";
import Marquee from "@/components/home/Marquee";
import Cta from "@/components/home/Cta";
import Faq from "@/components/home/Faq";
import GetInTouch from "@/components/home/GetInTouch";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <BusinessToBrilliance />
      <Technology />
      <Marquee />
      <Cta />
      <Faq />
      <GetInTouch />
    </>
  );
}
