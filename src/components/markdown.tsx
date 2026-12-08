"use client";

import "highlight.js/styles/github-dark.css";
import { Check, Copy } from "lucide-react";
import { isValidElement, useRef, useState, type ComponentProps, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { linkCitations } from "@/lib/citations";

function CodeBlock({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const cls = isValidElement<{ className?: string }>(children) ? (children.props.className ?? "") : "";
  const lang = cls.match(/language-([\w-]+)/)?.[1];

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable (insecure context or denied) */
    }
  }

  return (
    <div className="not-prose my-4 overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] text-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-1.5 text-xs text-zinc-400">
        <span>{lang ?? "text"}</span>
        <button type="button" onClick={copy} className="flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-zinc-100">
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre ref={ref} className="overflow-x-auto p-4 leading-6">
        {children}
      </pre>
    </div>
  );
}

const SAFE_LINK = /^(https?:|mailto:)/i;

export function Markdown({ text, onCite }: { text: string; onCite: (n: number) => void }) {
  const components: Components = {
    a({ href, children }) {
      const cite = href?.match(/^#cite-(\d+)$/);
      if (cite) {
        return (
          <button
            type="button"
            onClick={() => onCite(Number(cite[1]))}
            aria-label={`Show source ${cite[1]}`}
            className="mx-0.5 inline-flex size-5 -translate-y-0.5 items-center justify-center rounded bg-primary/10 align-middle text-[10px] font-semibold text-primary no-underline hover:bg-primary/20"
          >
            {cite[1]}
          </button>
        );
      }
      if (!href || !SAFE_LINK.test(href)) return <span>{children}</span>;
      return (
        <a href={href} target="_blank" rel="noopener noreferrer nofollow">
          {children}
        </a>
      );
    },
    // Remote images in model output could leak data through the request URL, so show the alt text instead.
    img({ alt }) {
      return alt ? <span className="text-muted-foreground">{`[image: ${alt}]`}</span> : null;
    },
    pre({ children }) {
      return <CodeBlock>{children}</CodeBlock>;
    },
    table({ children }) {
      return (
        <div className="not-prose my-4 overflow-x-auto rounded-xl border">
          <table className="w-full border-collapse text-sm">{children}</table>
        </div>
      );
    },
    thead: (p: ComponentProps<"thead">) => <thead className="bg-muted/60 text-left" {...p} />,
    th: (p: ComponentProps<"th">) => <th className="border-b px-3 py-2 font-semibold" {...p} />,
    td: (p: ComponentProps<"td">) => <td className="border-b px-3 py-2 align-top last:border-b-0" {...p} />,
  };

  return (
    <div
      className={[
        "prose prose-neutral dark:prose-invert max-w-none break-words text-base",
        "prose-p:leading-7 prose-p:my-3 prose-li:my-1 prose-li:leading-7",
        "prose-headings:font-semibold prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-h4:text-base",
        "prose-a:text-primary prose-a:underline prose-a:underline-offset-2",
        "prose-blockquote:border-l-4 prose-blockquote:font-normal prose-blockquote:not-italic prose-blockquote:text-muted-foreground",
        "prose-hr:my-6 prose-strong:font-semibold",
        "[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[0.9em] [&_:not(pre)>code]:font-normal",
        "[&_:not(pre)>code]:before:content-none [&_:not(pre)>code]:after:content-none",
        "[&_.contains-task-list]:list-none [&_.contains-task-list]:pl-0 [&_.task-list-item_input]:mr-2",
        "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
      ].join(" ")}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { detect: false, ignoreMissing: true }]]} components={components}>
        {linkCitations(text)}
      </ReactMarkdown>
    </div>
  );
}
