import { createFileRoute } from "@tanstack/react-router";
import { MissionCards } from "@/components/sections/MissionCards";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About JB Roadliiness — Built on discipline and care" },
      { name: "description", content: "Thirt-Five years of moving India's most critical industrial cargo with precision, transparency and trained operators." },
      { property: "og:title", content: "About JB Roadliiness" },
      { property: "og:description", content: "Built on discipline and care — moving India's most critical industrial cargo for over fifteen years." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-24">
      <MissionCards />
    </div>
  );
}