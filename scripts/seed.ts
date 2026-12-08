import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CORPUS_DIR, parseFrontMatter, splitSections } from "../src/lib/ingest.ts";
import { PINECONE_MODEL, deleteStale, upsertRecords } from "../src/lib/pinecone.ts";
import { LEVELS, type AccessLevel } from "../src/lib/roles.ts";

type Doc = { file: string; title: string; department: string; level: AccessLevel; chunks: string[] };

// Read the corpus folder.
const docs: Doc[] = [];
for (const level of LEVELS) {
  let files: string[] = [];
  try {
    files = readdirSync(join(CORPUS_DIR, level)).filter((f) => f.endsWith(".md")).sort();
  } catch {
    /* level folder may not exist yet */
  }
  for (const f of files) {
    const file = `${level}/${f}`;
    const { title, department, body } = parseFrontMatter(file, readFileSync(join(CORPUS_DIR, level, f), "utf8"));
    docs.push({ file, title, department, level, chunks: splitSections(title, body) });
  }
}
const total = docs.reduce((n, d) => n + d.chunks.length, 0);

// Pinecone embeds server-side. Write the new run first, then delete anything from older runs, so a
// failure part-way leaves the previous index usable. Chunk ids are stable (file#n), so reruns overwrite.
const runId = new Date().toISOString();
console.log(`Upserting ${total} chunks from ${docs.length} documents to Pinecone (${PINECONE_MODEL})...`);
await upsertRecords(
  docs.flatMap((d) =>
    d.chunks.map((text, i) => ({
      _id: `${d.file}#${i}`,
      chunk_text: text,
      title: d.title,
      department: d.department,
      access_level: d.level,
      source_file: d.file,
      chunk_index: i,
      run_id: runId,
    })),
  ),
);
await deleteStale(runId);

writeFileSync(
  join(CORPUS_DIR, "MANIFEST.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      vectorStore: "pinecone",
      embeddingModel: PINECONE_MODEL,
      totals: { documents: docs.length, chunks: total },
      documents: docs.map((d) => ({ file: d.file, title: d.title, department: d.department, accessLevel: d.level, chunks: d.chunks.length })),
    },
    null,
    2,
  ) + "\n",
);
console.log(`Indexed ${docs.length} documents, ${total} chunks. Manifest written to corpus/MANIFEST.json`);
