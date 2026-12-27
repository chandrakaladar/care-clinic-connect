import { createFileRoute } from "@tanstack/react-router";
import FaqPage from "@/pages/FaqPage";
import { routeSeo } from "@/lib/route-seo";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => routeSeo({
    title: "FAQ | We Care Physiotherapy Clinic, Guntur",
    description: "Frequently asked questions about We Care Physiotherapy Clinic in Kothapeta, Guntur — timings (Open daily 7 AM - 11 PM), services, location, and how to book.",
    path: "/faq",
  }),
});