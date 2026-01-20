import CallToAction from "@/components/CallToAction";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturesSection from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";
import NewsletterSection from "@/components/NewsletterSection";
import PopularItems from "@/components/PopularItems";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <main>
      <section>
        <HeroSection />
      </section>
      <section>
        <PopularItems />
      </section>
      <section>
        <CategoriesSection />
      </section>
      <section>
        <FeaturesSection />
      </section>
      <section>
        <TestimonialsSection />
      </section>
      <section>
        <NewsletterSection />
      </section>
      <section>
        <CallToAction />
      </section>
    </main>
  );
}