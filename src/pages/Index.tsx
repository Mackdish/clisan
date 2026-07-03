import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import SolutionsGrid from "@/components/home/SolutionsGrid";
import IndustriesStrip from "@/components/home/IndustriesStrip";
import ProgramsSection from "@/components/home/ProgramsSection";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import BonusSection from "@/components/home/BonusSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import Testimonials from "@/components/home/Testimonials";
import BlogPreview from "@/components/home/BlogPreview";
import FinalCTA from "@/components/home/FinalCTA";

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Clisanco Technologies | ICT Solutions & Digital Training in Kenya"
        description="Clisanco Technologies is a Kenyan digital partner delivering ICT consultancy, custom software, network and CCTV installation, cloud, cybersecurity and digital training."
        path="/"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Clisanco Technologies Limited",
          url: "/",
          email: "info@clisancotechnologies.org",
          telephone: "+254791491636",
          address: { "@type": "PostalAddress", addressLocality: "Kisumu", addressCountry: "KE" },
          sameAs: [
            "https://www.linkedin.com/company/clisanco-technologies-limited",
            "https://instagram.com/clisancotechnologies",
            "https://tiktok.com/@clisancotechnologies",
          ],
        }}
      />
      <HeroSection />
      <TrustBar />
      <SolutionsGrid />
      <IndustriesStrip />
      <ProjectsPreview />
      <ProgramsSection />
      <BonusSection />
      <WhyChooseSection />
      <Testimonials />
      <BlogPreview />
      <FinalCTA />
    </Layout>
  );
};

export default Index;
