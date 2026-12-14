import { notFound } from "next/navigation";

// Unknown paths land here so the 404 renders inside the localized layout.
export default function CatchAll() {
  notFound();
}
