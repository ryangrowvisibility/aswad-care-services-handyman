import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import RatingStrip from "./components/RatingStrip";
import ServicesSection from "./components/ServicesSection";
import PhotoMarquee from "./components/PhotoMarquee";
import TestimonialsSection from "./components/TestimonialsSection";
import ProcessSection from "./components/ProcessSection";
import StandardsSection from "./components/StandardsSection";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import FooterSection from "./components/FooterSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://aswad-care-services-handyman.vercel.app",
  name: "ASWAD Care Services - Handyman",
  description:
    "ASWAD Care Services is run by Frank, a reliable and highly-rated handyman serving Mississauga and the GTA. Services include painting, handyman work, property inspections, carpentry, plumbing repairs, and curtain installation. 5.0 stars across 17 Google reviews.",
  telephone: "+1-905-781-1180",
  url: "https://aswad-care-services-handyman.vercel.app",
  areaServed: [
    { "@type": "City", name: "Mississauga" },
    { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
  ],
  image:
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAESKKxHJxAlhvzsXxT8GoUKDWRicDnhTiRFJuxKFtbcUwpMbdJ-pKAJQte2EZ5MfjMlmArccv7qIumFmZ4it6IaVS1AYRiY9cgo74D0h8VWBBId6Jd4-ereUPlddcAj95T-XUxMkA=w800-h600-k-no",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "17",
    bestRating: "5",
  },
  sameAs: ["https://instagram.com"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Handyman & Home Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Painting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Handyman Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Property Inspection" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Carpentry" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plumbing Repairs" } },
    ],
  },
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NavBar />
      <main>
        <HeroSection />
        <RatingStrip />
        <ServicesSection />
        <PhotoMarquee />
        <TestimonialsSection />
        <ProcessSection />
        <StandardsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
