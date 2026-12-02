import mammoth from "mammoth";
import { embedMany } from "ai";
import { google } from "@ai-sdk/google";
import prisma from "./db.js";


function chunkText(text, chunkSize = 600, overlap = 100) {
  const cleanText = text
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const chunks = [];
  let start = 0;

  while (start < cleanText.length) {
    const end = start + chunkSize;
    chunks.push(cleanText.slice(start, end).trim());
    start += chunkSize - overlap;
  }
  return chunks.filter(Boolean);
}

async function ingestDocx() {
  const { value: rawText } = await mammoth.extractRawText({
    path: "./public/Kalid_Abdifeta_CV.docx",
  });

  const chunks = chunkText(rawText, 600, 100);
  console.log(`Split document into ${chunks.length} chunks.`);

  const { embeddings } = await embedMany({
    model: google.textEmbeddingModel("gemini-embedding-001"),
    values: chunks,
    providerOptions: {
      google: { outputDimensionality: 768 },
    },
  });

  await prisma.$executeRaw`DELETE FROM "DocumentChunk" WHERE source = 'Kalid_Abdifeta_CV.docx'`;

  for (let i = 0; i < chunks.length; i++) {
    const vectorString = `[${embeddings[i].join(",")}]`;
    await prisma.$executeRaw`
      INSERT INTO "DocumentChunk" (id, content, source, embedding)
      VALUES (gen_random_uuid()::text, ${chunks[i]}, 'Kalid_Abdifeta_CV.docx', ${vectorString}::vector)
    `;
  }

  console.log("Ingestion complete!");
}

ingestDocx()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
