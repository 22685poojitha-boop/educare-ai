// Server-side only. The API key is read from the environment and never sent to the browser.

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

interface GeminiResponse {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
}

export interface HistoryTurn {
  role: "user" | "assistant";
  content: string;
}

export async function generateWithGemini(input: {
  moduleTitle: string;
  question: string;
  context: string;
  history: HistoryTurn[];
}): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const systemText = [
    `You are EduCare AI, a guidance assistant for students and job seekers in India. Topic area: ${input.moduleTitle}.`,
    "Answer ONLY using the CONTEXT provided. If the context does not contain the answer, say you are not sure and point the user to the official sources in the context.",
    "Never invent dates, fees, eligibility numbers, helpline numbers or legal provisions.",
    "Keep answers short, plain and easy to follow. Do not use markdown symbols such as ** or #.",
    "You are not a lawyer or a career counsellor. Remind users to verify scholarships, exams and laws on official websites.",
  ].join(" ");

  const contents = [
    ...input.history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.content }],
    })),
    {
      role: "user",
      parts: [{ text: `CONTEXT:\n${input.context}\n\nQUESTION: ${input.question}` }],
    },
  ];

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents,
          generationConfig: { temperature: 0.2, maxOutputTokens: 700 },
        }),
        signal: AbortSignal.timeout(15000),
      },
    );

    if (!res.ok) {
      console.error("Gemini request failed with status", res.status);
      return null;
    }

    const data = (await res.json()) as GeminiResponse;
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    if (!text) return null;

    return text.replace(/\*\*/g, "").replace(/^#+\s*/gm, "").trim();
  } catch (err) {
    console.error("Gemini request error", err);
    return null;
  }
}
