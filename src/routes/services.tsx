import { createFileRoute } from "@tanstack/react-router";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyUsGrid } from "@/components/sections/WhyUsGrid";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — JB Roadliiness" },
      { name: "description", content: "Services engineered for industrial India: LPG transport, industrial cargo, dedicated contracts, long-distance and bulk freight." },
      { property: "og:title", content: "Services engineered for industrial India" },
      { property: "og:description", content: "From a single cylinder to a thousand pallets — every shipment treated with the same discipline." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="pt-24">
      <ServicesGrid />
      <WhyUsGrid />
    </div>
  );
}