// src/utils/gemini.js
import { GEMINI_API_URL, GEMINI_API_KEY } from "../constants.js";
import { exponentialBackoffFetch } from "./api.js";

export const summarizeArticle = async (title, description, content) => {
  const systemPrompt =
    "You are a professional news analyst. Provide 3–4 concise, bulleted key takeaways based on the provided news article. Be objective, factual, and clear. Use markdown.";

  const payload = {
    contents: [
      {
        parts: [{ text: `Summarize this news:\n\nTitle: ${title}\n\nDescription: ${description}\n\nContent: ${content}` }],
      },
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
  };

  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };

  const response = await exponentialBackoffFetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, options);

  const candidate = response.candidates?.[0];
  if (candidate?.content?.parts?.[0]?.text) {
    return candidate.content.parts[0].text;
  }
  throw new Error("Failed to generate summary.");
};
