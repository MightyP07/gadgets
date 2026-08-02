import Hero from "../components/Hero";
import StatsBanner from "../components/services/StatsBanner";
import Services from "../components/services/Services";
import WhyChooseUs from "../components/whychoose/WhyChoose";
import HowItWorks from "../components/howitworks/HowItWorks";
import Partners from "../components/partners/Partners";
import Testimonials from "../components/testimonials/Testimonials";
import FAQ from "../components/FAQ";
import ContactCTA from "../components/ContactCTA";
import Footer from "../components/footer/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">

      {/* Hero */}

      <Hero />

      {/* Trust Banner */}

      <StatsBanner />

      {/* Services */}

      <Services />

      {/* Why Us */}

      <WhyChooseUs />

      {/* Process */}

      <HowItWorks />

      {/* Trusted Brands */}

      <Partners />

      {/* Social Proof */}

      <Testimonials />

      {/* Questions */}

      <FAQ />

      {/* Contact */}

      <ContactCTA />

      {/* Footer */}

      <Footer />

    </main>
  );
}