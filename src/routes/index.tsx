import { createFileRoute } from "@tanstack/react-router";
import { SunsetDate } from "@/components/date/SunsetDate";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Little Sunset Date ♡" },
      { name: "description", content: "A tiny interactive sunset date story, made just for you." },
      { property: "og:title", content: "A Little Sunset Date ♡" },
      { property: "og:description", content: "A tiny interactive sunset date story, made just for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SunsetDate,
});
