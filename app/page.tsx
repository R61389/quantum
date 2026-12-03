import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { IndustrialSolutions } from "@/components/sections/industrial-solutions";
import { QuoteBuilder } from "@/components/sections/quote-builder";
import { ProductCatalog } from "@/components/sections/product-catalog";
import { LeadAcidVsLithium } from "@/components/sections/lead-acid-vs-lithium";
import { FleetEvaluation } from "@/components/sections/fleet-evaluation";
import { NeedHelper } from "@/components/sections/need-helper";
import { CoverageMap } from "@/components/sections/coverage-map";
import { LifetimePartner } from "@/components/sections/lifetime-partner";
import { LifecycleRecycling } from "@/components/sections/lifecycle-recycling";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Solutions } from "@/components/sections/solutions";
import { TechComparison } from "@/components/sections/tech-comparison";
import { EngineeringLab } from "@/components/sections/engineering-lab";
import { BmsSystem } from "@/components/sections/bms-system";
import { CaseStudies } from "@/components/sections/case-studies";
import { Process } from "@/components/sections/process";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { TechNotes } from "@/components/sections/tech-notes";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IndustrialSolutions />
        <QuoteBuilder />
        <ProductCatalog />
        <LeadAcidVsLithium />
        <FleetEvaluation />
        <NeedHelper />
        <CoverageMap />
        <LifetimePartner />
        <LifecycleRecycling />
        <TrustedBy />
        <Solutions />
        <TechComparison />
        <EngineeringLab />
        <BmsSystem />
        <CaseStudies />
        <Process />
        <Stats />
        <Testimonials />
        <TechNotes />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
