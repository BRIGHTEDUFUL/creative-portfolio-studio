import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/ContactPage";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Get in Touch — Bright Eduful" },
      {
        name: "description",
        content:
          "Contact Bright Eduful for cybersecurity consulting, security engineering, Synthxos partnerships, and practical security training.",
      },
      { property: "og:title", content: "Get in Touch — Bright Eduful" },
      {
        property: "og:description",
        content:
          "Start a conversation with Bright Eduful about cybersecurity, product engineering, or security training.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary" },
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
