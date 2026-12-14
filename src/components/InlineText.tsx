import Link from "next/link";
import { isZoomaliaDestination, zoomaliaLink } from "@/lib/partners/zoomalia";

/**
 * Liens du corps des fiches.
 * Internes : liens Next.
 * Zoomalia : même construction Affilae que le catalogue.
 * Weenect et Affilae : liens affiliés déjà trackés.
 * Toute autre URL externe reste du texte, pour ne pas publier un lien non suivi.
 */
function trackedHref(href: string): string | null {
  const trimmed = href.trim();
  if (!trimmed) return null;
  if (trimmed.includes("affilae.com/r/")) return trimmed;
  if (isZoomaliaDestination(trimmed)) return zoomaliaLink(trimmed);
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "weenect.com" && url.pathname.startsWith("/r/")) return trimmed;
  } catch {
    return null;
  }
  return null;
}

const linkClass =
  "font-semibold text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary";

export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const label = link[1];
      const href = link[2];
      if (href.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link key={i} href={href} className={linkClass}>
            {label}
          </Link>
        );
      }
      const external = trackedHref(href);
      if (external) {
        return (
          <a
            key={i}
            href={external}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className={linkClass}
          >
            {label}
            <span className="sr-only"> (lien affilié, nouvelle fenêtre)</span>
          </a>
        );
      }
      return <span key={i}>{label}</span>;
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    return <span key={i}>{part}</span>;
  });
}
