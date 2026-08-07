import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JB Roadliiness — Delivering reliability across every mile" },
      { name: "description", content: "India's premium LPG transport partner. 120+ vehicle fleet, 84+ cities, 98.4% on-time delivery." },
      { property: "og:title", content: "JB Roadliiness — Trust on every mile" },
      { property: "og:description", content: "India's premium LPG transport partner." },
    ],
  }),
  component: Index,
});

function Index() {
  return <Hero />;
}
