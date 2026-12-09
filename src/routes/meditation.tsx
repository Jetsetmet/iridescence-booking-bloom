import { pageHead } from "@/lib/seo";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/meditation")({
  head: () => pageHead("/meditation"),
  beforeLoad: () => {
    throw redirect({ to: "/breath-yoga" });
  },
});