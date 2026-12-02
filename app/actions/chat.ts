"use server";

import { groq } from "@ai-sdk/groq";
import { google } from "@ai-sdk/google";
import { embed, generateText } from "ai";
import prisma from "../../utils/db";

export interface chatmessage {
  role: "user" | "model";
  text: string;
}

interface RetrievedChunk {
  id: string;
  content: string;
  source: string;
  similarity: number;
}

export async function sendMessageToGroq(
  prompt: string,
  history: chatmessage[] = [],
): Promise<string> {
  const { embedding } = await embed({
    model: google.textEmbeddingModel("gemini-embedding-001"),
    value: prompt,
    providerOptions: {
      google: { outputDimensionality: 768 },
    },
  });

  const vectorString = `[${embedding.join(",")}]`;

  const matches = await prisma.$queryRaw<RetrievedChunk[]>`
    SELECT
      id,
      content,
      source,
      1 - (embedding <=> ${vectorString}::vector) AS similarity
    FROM "DocumentChunk"
    WHERE embedding IS NOT NULL
    ORDER BY embedding <=> ${vectorString}::vector ASC
    LIMIT 4
  `;

  const relevantContext = matches
    .filter((chunk) => chunk.similarity > 0.35)
    .map(
      (chunk, idx) => `[Source ${idx + 1}: ${chunk.source}]\n${chunk.content}`,
    )
    .join("\n\n---\n\n");

  const recentHistory = history
    .slice(-6)
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.text}`)
    .join("\n");

  const { text } = await generateText({
    model: groq("openai/gpt-oss-120b"),
    system: `You are a helpful AI assistant answering questions about Kalid Abdifeta based strictly on the provided context.
- Use ONLY the context below to answer factual questions.
- If the answer is not in the context, say clearly: "I don't have that information in my documents."
- Keep answers concise, accurate, and natural.

Context:
${relevantContext || "No relevant document context found."}`,
    prompt: recentHistory
      ? `Conversation History:\n${recentHistory}\n\nCurrent Question: ${prompt}`
      : prompt,
  });

  return text ?? "No response received.";
}
