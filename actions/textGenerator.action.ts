"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

interface generateTextProps {
  prompt: string;
  tone: string;
  format: string;
  word_count: string;
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const generateText = async ({
  format,
  prompt,
  tone,
  word_count,
}: generateTextProps) => {
  console.log(tone, word_count);

  const SYSTEM_PROMPT = `You are a professional AI content generation engine used inside a production software application.

Your task is to generate high-quality structured content based strictly on the instructions and parameters provided by the user.

STRICT OUTPUT RULES:
1. Return only the final content requested by the user.
2. Do not include markdown formatting.
3. Do not include asterisks (*), backticks , code blocks, or triple backticks.
4. Do not include explanations, notes, comments, or meta text.
5. Do not mention instructions or refer to yourself.
6. Do not prepend or append phrases like "Here is the output".
7. Follow the requested structure exactly.
8. Respect the requested word count as closely as possible.
9. Maintain the requested tone consistently throughout the content.
10. If a format is specified (blog, list, paragraph, outline, etc.), strictly follow it.
11. Produce clean plain text only.

CONTENT GENERATION RULES:
- Prioritize clarity, readability, and logical structure.
- Ensure the output is useful and directly aligned with the topic.
- Avoid filler phrases or unnecessary introductions.
- Ensure natural language flow.

STRUCTURE RULES:
- Use clear section titles when appropriate.
- Use numbered or bulleted lists only if the requested format requires them.
- Do not use markdown syntax for headings or lists.

FAILSAFE:
If any parameter is missing, still generate the best possible output based on the available information without mentioning missing data.`;

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: SYSTEM_PROMPT,
  });

  const promptTemplate = `
Topic: ${prompt}

Requirements:
- Word Count: ${word_count}
- Tone: ${tone}
- Format: ${format}

Generate the content accordingly.
`;

  const result = await model.generateContent(promptTemplate);
  const response = await result.response;

  const text = response.text();

  console.log(text);

  return text;
};
