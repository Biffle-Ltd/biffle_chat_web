import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

type LegalLayoutProps = {
  kicker: string;
  title: string;
  description?: string;
  introLabel?: string;
  variant?: "marketing" | "document";
  children: ReactNode;
};

const LEGAL_LINKS = [
  { to: "/terms", label: "Terms of Use" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/refund", label: "Refund Policy" },
  { to: "/child-safety", label: "Child Safety Standards" },
] as const;

export default function LegalLayout({
  kicker,
  title,
  description,
  introLabel = "Read the full policy",
  variant = "marketing",
  children,
}: LegalLayoutProps) {
  const location = useLocation();

  if (variant === "document") {
    return (
      <div className="min-h-screen bg-[#fbf4ff]">
        <section className="border-b border-[#eadcf6] bg-white">
          <div className="site-rail py-8 sm:py-10">
            <p className="text-sm font-medium text-[#7a2be2]">{kicker}</p>
            <h1 className="mt-2 max-w-3xl font-display text-[2.2rem] font-semibold leading-[1.05] text-[#14081f] sm:text-5xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#6b5a82] sm:text-lg">
                {description}
              </p>
            ) : null}
            <nav aria-label="Legal documents" className="mt-6 flex flex-wrap gap-2">
              {LEGAL_LINKS.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#7a2be2] text-white"
                        : "bg-[#fbf4ff] text-[#6b5a82] hover:bg-[#f3e8ff] hover:text-[#14081f]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>
        <div className="site-rail py-8 pb-12">{children}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbf4ff]">
      <section className="relative overflow-hidden bg-[#14081f] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_78%_at_88%_20%,rgba(74,28,122,0.42),transparent_68%)]" />
        <div className="site-rail relative py-10 sm:py-12">
          <p className="text-sm font-medium text-[#f4c8f0]">{kicker}</p>
          <h1 className="mt-2 max-w-3xl font-display text-[2.4rem] font-extrabold leading-[0.95] sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </section>
      <div className="site-rail py-8 pb-12">
        <p className="mb-6 text-sm font-medium text-[#7a2be2]">{introLabel}</p>
        {children}
      </div>
    </div>
  );
}
