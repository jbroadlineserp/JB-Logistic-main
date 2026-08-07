import { createFileRoute } from "@tanstack/react-router";
import { FleetCards } from "@/components/sections/FleetCards";
import { ComplianceBand } from "@/components/sections/ComplianceBand";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Fleet — JB Roadliiness" },
      { name: "description", content: "A modern, maintained and mission-ready fleet. GPS-enabled, periodically serviced and operated by trained drivers." },
      { property: "og:title", content: "Modern, maintained and mission-ready" },
      { property: "og:description", content: "Each vehicle is GPS-enabled, serviced and driven by trained operators." },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  return (
    <div className="pt-24">
      <FleetCards />
      <ComplianceBand />
    </div>
  );
}