import { searchPinecone } from "./pinecone.ts";
import { allowedLevels, type AccessLevel, type Role } from "./roles.ts";

export type Hit = {
  chunkId: string;
  title: string;
  chunkIndex: number;
  content: string;
  accessLevel: AccessLevel;
  similarity: number;
};

/** Pinecone applies the role's access filter before ranking, so a restricted chunk is never returned. */
export async function searchChunks(query: string, role: Role, k = 4): Promise<Hit[]> {
  const matches = await searchPinecone(query, allowedLevels(role), Math.min(k, 10));
  return matches.map((m) => ({
    chunkId: m._id,
    title: m.title ?? "Untitled",
    chunkIndex: Number(m.chunk_index ?? 0),
    content: m.chunk_text ?? "",
    accessLevel: (m.access_level ?? "public") as AccessLevel,
    similarity: m._score,
  }));
}
