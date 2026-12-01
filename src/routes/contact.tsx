import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/ContactPage";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Bright Eduful | Hire a Cybersecurity Expert in Ghana" },
      {
        name: "description",
        content:
          "Get in touch with Bright Eduful for cybersecurity consulting, security assessments, security training or Synthxos projects. Email, phone or LinkedIn.",
      },
      {
        property: "og:title",
        content: "Contact Bright Eduful | Hire a Cybersecurity Expert in Ghana",
      },
      {
        property: "og:description",
        content:
          "Get in touch with Bright Eduful for cybersecurity consulting, security assessments, security training or Synthxos projects. Email, phone or LinkedIn.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "Contact Bright Eduful | Hire a Cybersecurity Expert in Ghana",
      },
      {
        name: "twitter:description",
        content:
          "Get in touch with Bright Eduful for cybersecurity consulting, security assessments, security training or Synthxos projects. Email, phone or LinkedIn.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactRoute,
});

function ContactRoute() {
  return (
    <>
      <Navbar />
      <ContactPage />
    </>
  );
}
