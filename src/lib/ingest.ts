import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { deleteBySource, upsertRecords } from "./pinecone.ts";
import { LEVELS, type AccessLevel } from "./roles.ts";

export const CORPUS_DIR = resolve(/*turbopackIgnore: true*/ "corpus");
export const MAX_TEXT_CHARS = 200_000;
export const MAX_CHUNKS = 100;
const TARGET_CHUNK_CHARS = 900;

export function parseFrontMatter(file: string, raw: string): { title: string; department: string; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const meta = Object.fromEntries(
    m[1].split(/\r?\n/).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
  );
  if (!meta.title || !meta.department) throw new Error(`${file}: title and department are required`);
  return { title: meta.title, department: meta.department, body: m[2] };
}

/** Split on `##` headings when present, otherwise pack paragraphs up to ~900 characters. */
export function splitSections(title: string, body: string): string[] {
  const text = body.replace(/\r\n/g, "\n").trim();
  const label = (heading: string, content: string) => `${title} - ${heading}\n${content.replace(/\s*\n\s*/g, " ").trim()}`;

  if (/^## /m.test(text)) {
    const [preamble, ...sections] = text.split(/^## /m);
    const out: string[] = [];
    if (preamble.trim()) out.push(label("Overview", preamble.replace(/^# .*\n?/, "")));
    for (const s of sections) {
      const [heading, ...rest] = s.split("\n");
      if (rest.join(" ").trim()) out.push(label(heading.trim(), rest.join("\n")));
    }
    return out.filter((c) => c.split("\n")[1]?.trim());
  }

  const chunks: string[] = [];
  let cur = "";
  for (const para of text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)) {
    if (cur && cur.length + para.length > TARGET_CHUNK_CHARS) {
      chunks.push(cur);
      cur = "";
    }
    cur = cur ? `${cur} ${para}` : para;
    while (cur.length > TARGET_CHUNK_CHARS * 1.5) {
      chunks.push(cur.slice(0, TARGET_CHUNK_CHARS));
      cur = cur.slice(TARGET_CHUNK_CHARS);
    }
  }
  if (cur) chunks.push(cur);
  return chunks.map((c, i) => label(`Part ${i + 1}`, c));
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "document";
}

export function oneLine(s: string): string {
  return s.replace(/[\r\n]+/g, " ").trim();
}

export type NewDoc = { title: string; department: string; level: AccessLevel; sourceFile: string; chunks: string[] };

/** Document id used by the dashboard and API: the corpus path with "/" swapped for "~". */
export const docId = (file: string) => file.replace("/", "~");
export function fileFromId(id: string): string | null {
  const m = id.match(/^(public|internal|confidential)~([a-z0-9][a-z0-9._-]*\.md)$/);
  return m ? `${m[1]}/${m[2]}` : null;
}

/** Writes the document's chunks to Pinecone, which embeds the text itself. */
export async function indexDocument(d: NewDoc): Promise<{ id: string; chunks: number }> {
  try {
    await upsertRecords(
      d.chunks.map((text, i) => ({
        _id: `${d.sourceFile}#${i}`,
        chunk_text: text,
        title: d.title,
        department: d.department,
        access_level: d.level,
        source_file: d.sourceFile,
        chunk_index: i,
        run_id: "upload",
      })),
    );
  } catch (e) {
    await deleteBySource(d.sourceFile).catch(() => {}); // best effort: drop any partial write
    throw e;
  }
  return { id: docId(d.sourceFile), chunks: d.chunks.length };
}

/** Removes a document's chunks from Pinecone. */
export async function removeFromVectorStore(sourceFile: string): Promise<void> {
  await deleteBySource(sourceFile);
}

export type ListedDoc = { id: string; title: string; department: string; accessLevel: AccessLevel; sourceFile: string; chunks: number };

/** The corpus folder is the document list. Unreadable files are skipped, not fatal. */
export function listDocuments(): ListedDoc[] {
  const out: ListedDoc[] = [];
  for (const level of LEVELS) {
    let files: string[] = [];
    try {
      files = readdirSync(join(CORPUS_DIR, level)).filter((f) => f.endsWith(".md")).sort();
    } catch {
      continue; // level folder may not exist yet
    }
    for (const f of files) {
      const file = `${level}/${f}`;
      try {
        const { title, department, body } = parseFrontMatter(file, readFileSync(join(CORPUS_DIR, level, f), "utf8"));
        out.push({ id: docId(file), title, department, accessLevel: level, sourceFile: file, chunks: splitSections(title, body).length });
      } catch (e) {
        console.warn("skipping unreadable corpus file", file, e instanceof Error ? e.message : e);
      }
    }
  }
  return out;
}

/** Saves the upload as corpus/<level>/<slug>.md so the folder stays the source of truth. */
export function saveToCorpus(level: AccessLevel, title: string, department: string, body: string): string {
  const dir = join(CORPUS_DIR, level);
  mkdirSync(dir, { recursive: true });
  const base = slugify(title);
  let name = `${base}.md`;
  for (let n = 2; existsSync(join(dir, name)); n++) name = `${base}-${n}.md`;
  writeFileSync(join(dir, name), `---\ntitle: ${oneLine(title)}\ndepartment: ${oneLine(department)}\n---\n${body.trim()}\n`, {
    flag: "wx",
  });
  return `${level}/${name}`;
}

export function removeCorpusFile(sourceFile: string): boolean {
  const p = resolve(CORPUS_DIR, sourceFile);
  if (!p.startsWith(CORPUS_DIR + sep) || !existsSync(p)) return false;
  unlinkSync(p);
  return true;
}
