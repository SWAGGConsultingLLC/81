import { createFileRoute } from "@tanstack/react-router";
import { SignalFinder } from "@/components/signal-finder";
import { absoluteUrl } from "@/lib/canon-paths";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "81 Canon Bible — Read the Ethiopian Orthodox Bible Online" },
      {
        name: "description",
        content:
          "Read the 81-book Ethiopian Orthodox Bible canon online, including Genesis, the Gospels, Henok (1 Enoch), the Apocrypha, and other public-domain English texts.",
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
