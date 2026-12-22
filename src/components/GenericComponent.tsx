import React from "react";
import LegalDocument, {
  type LegalSection,
  type LegalSubsection,
} from "./LegalDocument";

interface Subsection {
  title?: string;
  description?: string;
  content?: string[];
  subsections?: string[];
}

interface Section {
  title: string;
  description?: string;
  content?: string[];
  subsections?: (string | Subsection)[];
}

interface TermsData {
  sections: Record<string, Section>;
  lastUpdated: string;
}

interface GenericPageProps {
  termsData: TermsData;
  title?: string;
}

function isLabel(text: string) {
  return text.endsWith(":");
}

function isPurposeLine(text: string) {
  return /^Purpose:\s+\S/.test(text);
}

function isClosingLine(text: string) {
  return /!$/.test(text);
}

export function contentToBlocks(
  content: string[] | undefined,
  description?: string,
): LegalSubsection[] {
  const blocks: LegalSubsection[] = [];
  if (description?.trim()) {
    blocks.push({ paragraphs: [description] });
  }

  let list: string[] = [];
  let afterLabel = false;

  const flushList = () => {
    if (list.length) {
      blocks.push({ list: [...list] });
      list = [];
    }
  };

  for (const raw of content ?? []) {
    const text = raw.trim();
    if (!text) continue;

    if (isLabel(text)) {
      flushList();
      blocks.push({ paragraphs: [text] });
      afterLabel = true;
      continue;
    }

    if (isPurposeLine(text)) {
      flushList();
      blocks.push({ paragraphs: [text] });
      afterLabel = false;
      continue;
    }

    if (afterLabel && !isClosingLine(text)) {
      list.push(text);
      continue;
    }

    const isShortItem = text.length <= 110 && !/[.!?]"?$/.test(text);
    if (isShortItem) {
      list.push(text);
      afterLabel = false;
      continue;
    }

    flushList();
    blocks.push({ paragraphs: [text] });
    afterLabel = false;
  }

  flushList();
  return blocks;
}

function withSubtitle(
  title: string | undefined,
  blocks: LegalSubsection[],
): LegalSubsection[] {
  if (!title) return blocks;
  if (blocks.length === 0) return [{ subtitle: title }];
  const [first, ...rest] = blocks;
  return [{ subtitle: title, ...first }, ...rest];
}

function objectSubsection(subsection: Subsection): LegalSubsection[] {
  const blocks = contentToBlocks(subsection.content, subsection.description);
  if (subsection.subsections?.length) {
    blocks.push({ list: subsection.subsections });
  }
  return withSubtitle(subsection.title, blocks);
}

export function genericDataToSections(termsData: TermsData): LegalSection[] {
  const sections: LegalSection[] = [];

  for (const section of Object.values(termsData.sections)) {
    const numbered = /^\d+\.\s/.test(section.title);
    if (numbered && sections.length > 0) {
      const parent = sections[sections.length - 1];
      parent.subsections = [
        ...(parent.subsections ?? []),
        ...withSubtitle(
          section.title,
          contentToBlocks(section.content, section.description),
        ),
      ];
      continue;
    }

    const subsections: LegalSubsection[] = [
      ...contentToBlocks(section.content, section.description),
    ];
    for (const item of section.subsections ?? []) {
      if (typeof item === "string") {
        subsections.push({ paragraphs: [item] });
      } else {
        subsections.push(...objectSubsection(item));
      }
    }

    sections.push({
      title: section.title,
      subsections: subsections.length ? subsections : undefined,
    });
  }

  return sections;
}

export const GenericPage: React.FC<GenericPageProps> = ({ termsData }) => {
  return (
    <LegalDocument
      sections={genericDataToSections(termsData)}
      lastUpdated={termsData.lastUpdated}
    />
  );
};

export default GenericPage;
