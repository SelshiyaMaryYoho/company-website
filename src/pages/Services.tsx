import ServiceHero from "../components/services/ServicesHero";
import ServicesGrid from "../components/services/ServicesGrid";
import Process from "../components/services/Process";
import Technologies from "../components/services/Technologies";
import WhyChooseServices from "../components/services/WhyChooseServices";
import Industries from "../components/services/Industries";
import FAQ from "../components/services/FAQ";
import ServiceCTA from "../components/services/ServiceCTA";


const Services = () => {
  return (
    <main>

      <ServiceHero />

      <ServicesGrid />

      <Process />

      <Technologies />

      <WhyChooseServices />

      <Industries />

      <FAQ />

      <ServiceCTA />

    </main>
  );
};


export default Services;