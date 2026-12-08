const BN = "০১২৩৪৫৬৭৮৯";
const ascii = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));

/**
 * Turns citation markers like [1], [1, 2] or [২] into markdown links "[1](#cite-1)" so the renderer can
 * show them as chips. Fenced code and inline code are left untouched. An unterminated fence (mid-stream) is
 * treated as code to the end.
 */
export function linkCitations(md: string): string {
  return md
    .split(/(```[\s\S]*?(?:```|$)|`[^`\n]*`)/g)
    .map((part, i) =>
      i % 2
        ? part
        : part.replace(/\[([\d০-৯]+(?:\s*[,،]\s*[\d০-৯]+)*)\](?!\()/g, (_, nums: string) =>
            nums
              .split(/\s*[,،]\s*/)
              .map((n) => `[${ascii(n)}](#cite-${ascii(n)})`)
              .join(""),
          ),
    )
    .join("");
}
