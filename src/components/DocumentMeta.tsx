import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DEFAULT_TITLE = "Biffle — India's Creator Platform";

const PAGE_TITLES: Record<string, string> = {
  "/": DEFAULT_TITLE,
  "/creators": "For Creators — Biffle",
  "/about": "About Us — Biffle",
  "/guidelines": "Community Guidelines — Biffle",
  "/privacy": "Privacy Policy — Biffle",
  "/terms": "Terms of Use — Biffle",
  "/refund": "Refund Policy — Biffle",
  "/safety": "Safety & Compliance — Biffle",
  "/child-safety": "Child Safety Standards — Biffle",
  "/support": "Contact Us — Biffle",
  "/products": "Product and Services — Biffle",
  "/pricing": "Plans & Pricing — Biffle",
  "/creator-registration": "Become a Creator — Biffle",
  "/login": "Log in — Biffle",
  "/coins": "Buy Coins — Biffle",
};

const NOINDEX_PATHS = new Set([
  "/login",
  "/coins",
  "/payment-summary",
  "/payment-gateway",
  "/payu/callback",
  "/fbredirect",
  "/creator-verification",
  "/app",
]);

function canonicalPath(pathname: string): string {
  if (pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/**
 * The static index.html is served for every route. A homepage canonical
 * there would tell search engines that /privacy and /terms are the homepage.
 * This sets the canonical from the address bar, and keeps account and
 * payment screens out of the index.
 */
export default function DocumentMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = canonicalPath(pathname);
    const privatePage = NOINDEX_PATHS.has(path);
    const origin = window.location.origin;
    document.title = PAGE_TITLES[path] ?? DEFAULT_TITLE;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (privatePage) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = `${origin}${path}`;
    }

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = privatePage ? "noindex, nofollow" : "index, follow";
  }, [pathname]);

  return null;
}
