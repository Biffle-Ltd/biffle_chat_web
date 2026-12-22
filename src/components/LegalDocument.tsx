import type { ReactNode } from "react";

export type LegalSubsection = {
  subtitle?: string;
  paragraphs?: string[];
  list?: (string | string[])[];
};

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  subsections?: LegalSubsection[];
};

export function displayLegalTitle(title: string) {
  const trimmed = title.trim();
  if (trimmed !== trimmed.toUpperCase() || !/[A-Z]/.test(trimmed)) {
    return trimmed;
  }
  return trimmed.replace(/[A-Za-z]+/g, (word) => {
    return word.charAt(0) + word.slice(1).toLowerCase();
  });
}

function sectionId(index: number) {
  return `legal-${index}`;
}

function renderList(list: (string | string[])[], level = 1): ReactNode {
  return (
    <ul className={`space-y-2 ${level > 1 ? "ml-4" : ""}`}>
      {list.map((item, idx) => {
        if (Array.isArray(item)) {
          return (
            <li key={idx} className="list-none">
              {renderList(item, level + 1)}
            </li>
          );
        }
        const isPrice = /INR|Price:/i.test(item);
        return (
          <li
            key={idx}
            className={`flex items-start gap-3 text-[15px] leading-relaxed text-[#3d2d52] ${
              isPrice ? "font-semibold text-[#1f8f7c]" : ""
            }`}
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#7a2be2]" />
            <span>{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Toc({
  sections,
  compact = false,
}: {
  sections: LegalSection[];
  compact?: boolean;
}) {
  return (
    <ol className={compact ? "space-y-2" : "space-y-2"}>
      {sections.map((section, idx) => (
        <li key={`${section.title}-${idx}`}>
          <a
            href={`#${sectionId(idx)}`}
            className="block text-sm leading-snug text-[#6b5a82] transition-colors hover:text-[#14081f]"
          >
            {displayLegalTitle(section.title)}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function LegalDocument({
  sections,
  lastUpdated,
  footer,
}: {
  sections: LegalSection[];
  lastUpdated?: string;
  footer?: ReactNode;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
      <nav aria-label="Jump to a policy section" className="lg:hidden">
        <details className="rounded-2xl border border-[#eadcf6] bg-white p-4">
          <summary className="cursor-pointer text-sm font-medium text-[#14081f]">
            On this page
          </summary>
          <div className="mt-3">
            <Toc sections={sections} compact />
          </div>
        </details>
      </nav>

      <nav aria-label="Policy sections" className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-[#eadcf6] bg-white p-4">
          <p className="mb-3 text-sm font-medium text-[#14081f]">On this page</p>
          <Toc sections={sections} />
        </div>
      </nav>

      <div>
      <article className="rounded-2xl border border-[#eadcf6] bg-white px-5 py-6 sm:px-8 sm:py-8">
        {sections.map((section, idx) => (
          <section
            key={`${section.title}-${idx}`}
            id={sectionId(idx)}
            className={`scroll-mt-24 ${idx === 0 ? "" : "mt-10 border-t border-[#eadcf6] pt-8"}`}
          >
            <h2 className="font-display text-2xl font-semibold leading-tight text-[#14081f]">
              {displayLegalTitle(section.title)}
            </h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs?.map((paragraph) =>
                paragraph.trim() ? (
                  <p
                    key={paragraph}
                    className="text-[15px] leading-7 text-[#3d2d52]"
                  >
                    {paragraph}
                  </p>
                ) : null,
              )}
              {section.subsections?.map((sub, sidx) => (
                <div key={`${section.title}-${sidx}`} className="space-y-3">
                  {sub.subtitle ? (
                    <h3 className="font-display text-lg font-semibold text-[#2a0f4a]">
                      {displayLegalTitle(sub.subtitle)}
                    </h3>
                  ) : null}
                  {sub.paragraphs?.map((paragraph) =>
                    paragraph.trim() ? (
                      <p
                        key={paragraph}
                        className="text-[15px] leading-7 text-[#3d2d52]"
                      >
                        {paragraph}
                      </p>
                    ) : null,
                  )}
                  {sub.list ? renderList(sub.list) : null}
                </div>
              ))}
            </div>
          </section>
        ))}
        {lastUpdated ? (
          <p className="mt-10 border-t border-[#eadcf6] pt-4 text-sm text-[#6b5a82]">
            Last updated {lastUpdated}
          </p>
        ) : null}
      </article>
      {footer}
      </div>
    </div>
  );
}
