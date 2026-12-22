import { CheckCircle, Instagram } from "lucide-react";
import BiffleLogo from "./BiffleLogo";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

const LINKS = [
  {
    title: "Explore",
    items: [
      ["products", "Product And Services"],
      ["pricing", "Plans & Pricing"],
      ["creators", "For Creators"],
      ["home", "For Fans"],
      ["about", "About Us"],
    ],
  },
  {
    title: "Support",
    items: [
      ["safety", "Safety & Compliance"],
      ["support", "Contact Us"],
      ["guidelines", "Community Guidelines"],
    ],
  },
  {
    title: "Legal",
    items: [
      ["terms", "Terms of Use"],
      ["privacy", "Privacy Policy"],
      ["refund", "Refund Policy"],
      ["child-safety", "Child Safety Standards"],
    ],
  },
] as const;

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#14081f] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_88%_0%,rgba(74,28,122,0.28),transparent_62%)]" />
      <div className="site-rail relative py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <button
              type="button"
              onClick={() => onNavigate?.("home")}
              aria-label="Biffle home"
              className="mb-4 flex items-center gap-2"
            >
              <BiffleLogo className="size-12 rounded-2xl" />
              <span className="font-display text-2xl font-extrabold">Biffle</span>
            </button>
            <p className="text-sm leading-relaxed text-white/70">
              Biffle.ai connects you with verified experts through premium
              short-form content in a safe, compliant, and engaging digital
              environment.
            </p>
            <a
              href="https://www.instagram.com/biffle.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
            >
              <Instagram className="size-4" />
              Instagram
            </a>
          </div>
          {LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-display text-lg font-bold">{group.title}</h3>
              <ul className="flex flex-col gap-2 text-sm">
                {group.items.map(([id, label]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => onNavigate?.(id)}
                      className="text-white/70 transition-colors hover:text-white"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2024 Biffle. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <CheckCircle className="size-4 text-[#27cdb1]" />
            SSL Secured
          </p>
        </div>
      </div>
    </footer>
  );
}
