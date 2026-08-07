import { createFileRoute } from "@tanstack/react-router";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { OperationsGallery } from "@/components/sections/OperationsGallery";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process — JB Roadliiness" },
      { name: "description", content: "Six steps. One seamless journey — from booking to successful delivery." },
      { property: "og:title", content: "Six steps. One seamless journey." },
      { property: "og:description", content: "Inside the JB Roadliiness dispatch process — every stage, transparent." },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <div className="pt-24">
      <ProcessTimeline />
    </div>
  );
}