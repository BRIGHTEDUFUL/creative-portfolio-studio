import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { SecuritySection } from "@/components/SecuritySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { ASSETS, CAPABILITIES, PROFILE } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bright Eduful | Cybersecurity Expert in Accra, Ghana" },
      {
        name: "description",
        content:
          "Bright Eduful is a cybersecurity expert in Accra, Ghana and co-founder of Synthxos, specialising in threat analysis, incident response and cloud security.",
      },
      {
        property: "og:title",
        content: "Bright Eduful | Cybersecurity Expert in Accra, Ghana",
      },
      {
        property: "og:description",
        content:
          "Bright Eduful is a cybersecurity expert in Accra, Ghana and co-founder of Synthxos, specialising in threat analysis, incident response and cloud security.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:description",
        content:
          "Bright Eduful is a cybersecurity expert in Accra, Ghana and co-founder of Synthxos, specialising in threat analysis, incident response and cloud security.",
      },
      {
        name: "twitter:title",
        content: "Bright Eduful | Cybersecurity Expert in Accra, Ghana",
      },
      {
        name: "keywords",
        content:
          "Bright Eduful, cybersecurity expert Ghana, Synthxos co-founder, threat analysis, incident response, vulnerability management, SOC analyst Accra",
      },
      ...(ASSETS.heroPortrait.startsWith("https://")
        ? [
            { property: "og:image", content: ASSETS.heroPortrait },
            { name: "twitter:image", content: ASSETS.heroPortrait },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: PROFILE.name,
          jobTitle: "Cybersecurity Expert",
          description: PROFILE.tagline,
          email: `mailto:${PROFILE.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
          alumniOf: { "@type": "CollegeOrUniversity", name: PROFILE.education.school },
          worksFor: { "@type": "Organization", name: "Synthxos", url: PROFILE.synthxosUrl },
          sameAs: [PROFILE.linkedin, PROFILE.synthxosUrl],
          knowsAbout: CAPABILITIES.map((c) => c.label),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="site-pattern pointer-events-none fixed inset-0 z-0" />
      <a
        href="#experience"
        className="sr-only fixed left-4 top-4 z-[60] rounded-md bg-foreground px-4 py-3 text-background focus:not-sr-only"
      >
        Skip to experience
      </a>
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <SecuritySection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsSection />
        <StorySection />
        <ContactSection />
      </main>
    </div>
  );
}
