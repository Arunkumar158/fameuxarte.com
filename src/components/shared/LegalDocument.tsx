import React from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, AlertCircle } from "lucide-react";

interface LegalDocumentProps {
  documentType: string;
  fallbackTitle: string;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-linen">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let listItems: { ordered: boolean; items: string[] } | null = null;

  const flushList = (keyPrefix: string) => {
    if (!listItems) return;
    if (listItems.ordered) {
      elements.push(
        <ol key={keyPrefix} className="list-decimal pl-5 space-y-2.5 text-[#bbb]">
          {listItems.items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={keyPrefix} className="list-disc pl-5 space-y-2 text-[#bbb]">
          {listItems.items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ul>
      );
    }
    listItems = null;
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(`list-${index}`);
      return;
    }

    // Skip top-level H1 (# ...) since the document header already displays the title
    if (line.startsWith("# ") && index < 3) {
      flushList(`list-${index}`);
      return;
    }

    if (line.startsWith("### ")) {
      flushList(`list-${index}`);
      elements.push(
        <h3 key={`h3-${index}`} className="text-base font-medium text-linen pt-3">
          {renderInlineFormatting(line.slice(4))}
        </h3>
      );
      return;
    }

    if (line.startsWith("## ") || line.startsWith("# ")) {
      flushList(`list-${index}`);
      const text = line.startsWith("## ") ? line.slice(3) : line.slice(2);
      elements.push(
        <h2 key={`h2-${index}`} className="text-xl font-serif text-linen pt-4">
          {renderInlineFormatting(text)}
        </h2>
      );
      return;
    }

    const orderedMatch = line.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (!listItems || !listItems.ordered) {
        flushList(`list-${index}`);
        listItems = { ordered: true, items: [] };
      }
      listItems.items.push(orderedMatch[1]);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      if (!listItems || listItems.ordered) {
        flushList(`list-${index}`);
        listItems = { ordered: false, items: [] };
      }
      listItems.items.push(line.slice(2));
      return;
    }

    flushList(`list-${index}`);
    elements.push(
      <p key={`p-${index}`} className="text-[15px] leading-relaxed text-[#bbb]">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList("list-end");

  return <div className="space-y-4 font-sans">{elements}</div>;
}

export function LegalDocument({ documentType, fallbackTitle }: LegalDocumentProps) {
  const { data: document, isLoading, error } = useQuery({
    queryKey: ['legal-document', documentType],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('legal_documents')
        .select('*')
        .eq('document_type', documentType)
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error("Error fetching legal document:", error);
        throw error;
      }
      
      return data;
    }
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-[#888]">
        <Loader2 className="w-8 h-8 animate-spin text-gold mb-4" />
        <p>Loading document...</p>
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center max-w-md mx-auto">
        <AlertCircle className="w-12 h-12 text-[#666] mb-4" />
        <h1 className="text-2xl font-serif tracking-tight text-linen mb-2">{fallbackTitle}</h1>
        <p className="text-[#888]">
          This document is currently being updated. Please check back shortly or contact fameuxarte@gmail.com.
        </p>
      </div>
    );
  }

  return (
    <article className="max-w-none">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-serif tracking-tight text-linen mb-4">
          {document.title || fallbackTitle}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#888] font-mono border-b border-border-subtle pb-5">
          <span>Version: {document.version}</span>
          <span>•</span>
          <span>
            Last Updated: {document.updated_at 
              ? new Date(document.updated_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })
              : 'Unknown'}
          </span>
          {document.effective_at && (
            <>
              <span>•</span>
              <span>
                Effective: {new Date(document.effective_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
              </span>
            </>
          )}
        </div>
      </header>

      <MarkdownContent content={document.content || ""} />
    </article>
  );
}
