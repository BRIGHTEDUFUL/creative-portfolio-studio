import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { SecuritySection } from "@/components/SecuritySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bright Eduful — Co-Founder of Synthxos & Cybersecurity Analyst" },
      {
        name: "description",
        content:
          "Portfolio of Bright Eduful — Co-Founder of Synthxos and Cybersecurity Analyst specializing in threat analysis, vulnerability management, and incident response.",
      },
      { property: "og:title", content: "Bright Eduful — Co-Founder of Synthxos & Cybersecurity Analyst" },
      {
        property: "og:description",
        content:
          "Co-Founder of Synthxos and Cybersecurity Analyst safeguarding digital assets through threat hunting, cloud security, and resilient engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div aria-hidden="true" className="site-pattern pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-40 bg-gradient-to-b from-primary/5 to-transparent animate-scan" />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <StorySection />
        <SecuritySection />
        <ExperienceSection />
        <ProjectsSection />
        <CredentialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
