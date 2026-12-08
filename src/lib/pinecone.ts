import { Pinecone } from "@pinecone-database/pinecone";

// Pinecone hosted-embedding index (llama-text-embed-v2). Pinecone embeds `chunk_text` on write and
// embeds the query text on search, so no vectors are handled here.
export const PINECONE_MODEL = "llama-text-embed-v2";
export const NAMESPACE = "main";
const UPSERT_BATCH = 96; // Pinecone's limit when the schema uses integrated embedding

/** Minimum similarity for a chunk to count as relevant. Measured on this model: relevant ~0.5+, unrelated ~0.1-0.28. */
export const MIN_SIMILARITY = 0.35;

export function pineconeKey(): string | undefined {
  return process.env.PINECONE_API_KEY ?? process.env.pinecodevector;
}

type Index = ReturnType<Pinecone["index"]>;
let cached: Index | undefined;

function index(): Index {
  const apiKey = pineconeKey();
  const host = process.env.PINECONE_INDEX_HOST;
  if (!apiKey || !host) {
    throw new Error("Pinecone is not configured: set PINECONE_API_KEY (or pinecodevector) and PINECONE_INDEX_HOST.");
  }
  cached ??= new Pinecone({ apiKey }).index({ host, namespace: NAMESPACE });
  return cached;
}

export type VectorRecord = {
  _id: string;
  chunk_text: string;
  title: string;
  department: string;
  access_level: string;
  source_file: string;
  chunk_index: number;
  run_id: string;
};

export async function upsertRecords(records: VectorRecord[]): Promise<void> {
  for (let i = 0; i < records.length; i += UPSERT_BATCH) {
    await index().documents.upsert({ documents: records.slice(i, i + UPSERT_BATCH) });
  }
}

export async function deleteBySource(sourceFile: string): Promise<void> {
  await index().documents.delete({ filter: { source_file: { $eq: sourceFile } } });
}

/** Removes everything not written by the given run, so a reindex never leaves stale chunks behind. */
export async function deleteStale(runId: string): Promise<void> {
  await index().documents.delete({ filter: { run_id: { $ne: runId } } });
}

export type PineconeMatch = {
  _id: string;
  _score: number;
  chunk_text?: string;
  title?: string;
  access_level?: string;
  chunk_index?: number;
  source_file?: string;
};

/** The access filter is applied by Pinecone before ranking, so restricted chunks are never returned. */
export async function searchPinecone(query: string, levels: string[], topK: number): Promise<PineconeMatch[]> {
  const res = await index().documents.search({
    scoreBy: [{ type: "embed", field: "chunk_text", query }],
    topK,
    includeFields: ["chunk_text", "title", "access_level", "chunk_index", "source_file"],
    filter: { access_level: { $in: levels } },
  });
  return res.matches as unknown as PineconeMatch[];
}
