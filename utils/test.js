import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

export async function tata() {
  const { text } = await generateText({
    model: groq("openai/gpt-oss-120b"),
    prompt: "Write a vegetarian lasagna recipe for 4 people.",
  });
  console.log(text);
}

tata();
