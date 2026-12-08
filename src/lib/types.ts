import type { UIMessage } from "ai";
import type { AccessLevel } from "./roles";

export type SourceInfo = {
  n: number;
  title: string;
  chunkIndex: number;
  accessLevel: AccessLevel;
  similarity: number;
  excerpt: string;
};

export type ChatMessage = UIMessage<never, { sources: SourceInfo[] }>;
