import { createGoogleGenerativeAI } from "@ai-sdk/google";

// Gemini is used for chat answers only; Pinecone does the embedding.
// `geminiaiapikey` is the name currently used in .env.
export function geminiKey(): string | undefined {
  return process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY ?? process.env.geminiaiapikey ?? process.env.aiapikey;
}

export const CHAT_MODEL = process.env.CHAT_MODEL ?? "gemini-3.5-flash-lite";

export function google() {
  return createGoogleGenerativeAI({ apiKey: geminiKey() });
}
