import { permanentRedirect } from "next/navigation";

// The Santa map now sits at the top of the Santa guide.
export default function SantaMapRedirect() {
  permanentRedirect("/blog/where-to-meet-santa-in-bangkok");
}
