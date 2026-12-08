import { z } from "zod";
import { adminDenied, adminTokenRequired } from "@/lib/admin";
import {
  MAX_CHUNKS,
  MAX_TEXT_CHARS,
  indexDocument,
  listDocuments,
  oneLine,
  removeCorpusFile,
  saveToCorpus,
  splitSections,
} from "@/lib/ingest";
import { PINECONE_MODEL } from "@/lib/pinecone";
import { LEVELS } from "@/lib/roles";

export const maxDuration = 120;

export async function GET(req: Request) {
  const denied = adminDenied(req);
  if (denied) return denied;
  return Response.json({ documents: listDocuments(), embedder: `pinecone:${PINECONE_MODEL}`, tokenRequired: adminTokenRequired() });
}

const Upload = z.object({
  title: z.string().trim().min(1).max(120),
  department: z.string().trim().min(1).max(60),
  level: z.enum(LEVELS),
  text: z.string().min(20).max(MAX_TEXT_CHARS),
});

export async function POST(req: Request) {
  const denied = adminDenied(req);
  if (denied) return denied;

  let parsed;
  try {
    parsed = Upload.safeParse(await req.json());
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!parsed.success) {
    return Response.json({ error: "Check the title, department, level and text (20 to 200,000 characters)." }, { status: 400 });
  }

  const { level } = parsed.data;
  const title = oneLine(parsed.data.title);
  const department = oneLine(parsed.data.department);
  const chunks = splitSections(title, parsed.data.text);
  if (chunks.length === 0) return Response.json({ error: "No readable text found." }, { status: 400 });
  if (chunks.length > MAX_CHUNKS) {
    return Response.json({ error: `Too many sections (${chunks.length}). The limit is ${MAX_CHUNKS}.` }, { status: 400 });
  }

  const sourceFile = saveToCorpus(level, title, department, parsed.data.text);
  try {
    const { id } = await indexDocument({ title, department, level, sourceFile, chunks });
    return Response.json({ id, title, level, chunks: chunks.length, sourceFile }, { status: 201 });
  } catch (e) {
    removeCorpusFile(sourceFile); // keep folder and index in step
    console.error("ingest failed", e instanceof Error ? e.message : e);
    return Response.json({ error: "Indexing failed. Check the embedding service and try again." }, { status: 502 });
  }
}
