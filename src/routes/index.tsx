import { createFileRoute } from "@tanstack/react-router";
import { SignalFinder } from "@/components/signal-finder";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <SignalFinder />;
}
