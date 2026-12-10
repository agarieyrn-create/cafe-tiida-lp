import About from "@/components/About";
import Access from "@/components/Access";
import Day from "@/components/Day";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import Reserve from "@/components/Reserve";
import Staff from "@/components/Staff";
import Voices from "@/components/Voices";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Day />
        <Staff />
        <Voices />
        <Faq />
        <Access />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
