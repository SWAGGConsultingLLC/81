import { createFileRoute } from "@tanstack/react-router";
import { SignalFinder } from "@/components/signal-finder";
import { absoluteUrl } from "@/lib/canon-paths";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "81 Canon Bible — Ethiopian Orthodox Canon Online" },
      {
        name: "description",
        content:
          "Explore the 81-book Ethiopian Orthodox Bible canon and read available public-domain English texts free online, including the broader canon and Apocrypha.",
      },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
  }),
  component: Home,
});

function Home() {
  return <SignalFinder />;
}
