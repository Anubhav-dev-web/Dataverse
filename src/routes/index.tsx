import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { CapabilityTicker } from "@/components/sections/CapabilityTicker";
import { StatsGrid } from "@/components/sections/StatsGrid";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anubhav Verma | Data Analyst Portfolio" },
      {
        name: "description",
        content:
          "Data Analyst at GlobalLogic. BI dashboards, predictive analytics, ETL pipelines, and data storytelling.",
      },
      { property: "og:title", content: "Anubhav Verma | Data Analyst Portfolio" },
      {
        property: "og:description",
        content: "BI dashboards, predictive analytics & data storytelling.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <CapabilityTicker />
      <StatsGrid />
      <About />
      <Skills />
      <FeaturedProjects />
    </>
  );
}
