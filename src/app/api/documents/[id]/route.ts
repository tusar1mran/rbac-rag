import { adminDenied } from "@/lib/admin";
import { fileFromId, removeCorpusFile, removeFromVectorStore } from "@/lib/ingest";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = adminDenied(req);
  if (denied) return denied;

  const file = fileFromId((await params).id);
  if (!file) return Response.json({ error: "Invalid id" }, { status: 400 });

  // Remove the chunks first: if Pinecone fails, the file stays and the document remains listed.
  try {
    await removeFromVectorStore(file);
  } catch (e) {
    console.error("vector delete failed", e instanceof Error ? e.message : e);
    return Response.json({ error: "Could not remove the document from the vector index." }, { status: 502 });
  }
  if (!removeCorpusFile(file)) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ ok: true });
}
