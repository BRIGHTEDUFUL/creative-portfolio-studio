import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { SecuritySection } from "@/components/SecuritySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { ASSETS } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bright Eduful — Co-Founder of Synthxos & Cybersecurity Analyst" },
      {
        name: "description",
        content:
          "Portfolio of Bright Eduful — Co-Founder of Synthxos and Cybersecurity Analyst specializing in threat analysis, vulnerability management, and incident response.",
      },
      {
        property: "og:title",
        content: "Bright Eduful — Co-Founder of Synthxos & Cybersecurity Analyst",
      },
      {
        property: "og:description",
        content:
          "Co-Founder of Synthxos and Cybersecurity Analyst safeguarding digital assets through threat hunting, cloud security, and resilient engineering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(ASSETS.heroPortrait.startsWith("https://")
        ? [
            { property: "og:image", content: ASSETS.heroPortrait },
            { name: "twitter:image", content: ASSETS.heroPortrait },
          ]
        : []),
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
