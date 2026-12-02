"use server";
import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";
import { GoogleGenAI } from "@google/genai";
export interface chatmessage {
  role: "user" | "model";
  text: string;
}

const ai = new GoogleGenAI({});

export async function sendMessageToGroq(prompt: string): Promise<string> {
  const { text } = await generateText({
    model: groq("openai/gpt-oss-120b"),
    prompt: prompt,
  });

  return text ?? "No response received.";
}
