import { createFileRoute } from "@tanstack/react-router";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { ContactSection } from "@/components/sections/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — JB Roadliiness" },
      { name: "description", content: "Speak with our operations desk. Enterprise enquiries answered within one business hour." },
      { property: "og:title", content: "Let's plan your next shipment" },
      { property: "og:description", content: "Our operations desk replies to every enterprise enquiry personally." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pt-24">
      <Testimonials />
      <Faq />
      <ContactSection />
    </div>
  );
}