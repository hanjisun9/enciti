import HeroSection from "./components/hero/page";
import Unit from "./unitt/page";
import Galery from "./galery/page";
import Information from "./information/page";
import BlogSpot from "./about/page";

export default function HomePage() {
  return (
    <div className="Home">
      <section id="home" className="scroll-mt-20">
        <HeroSection />
      </section>

      <section id="blog" className="scroll-mt-20">
        <BlogSpot />
      </section>

      <section id="unit" className="scroll-mt-20">
        <Unit />
      </section>

      <section id="galery" className="scroll-mt-20">
        <Galery />
      </section>

      <section id="information" className="scroll-mt-20">
        <Information />
      </section>
    </div>
  );
}