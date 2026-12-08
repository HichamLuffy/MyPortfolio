import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Leadership } from "@/components/sections/Leadership";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Software Engineering Student",
  email: `mailto:${site.email}`,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Khouribga", addressCountry: "MA" },
  alumniOf: ["1337 School", "ALX Software Engineering", "Ibn Zohr University"],
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Work />
        <Leadership />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
