import { MODULES, type ModuleId } from "@/lib/modules";
import { searchKnowledge, type Source } from "@/lib/knowledge";
import { generateWithGemini, type HistoryTurn } from "@/lib/llm";

export type ChatTurn = HistoryTurn;

export interface ChatReply {
  reply: string;
  sources: Source[];
  mode: "llm" | "kb" | "none";
}

function uniqueSources(sources: Source[]): Source[] {
  const seen = new Set<string>();
  return sources.filter((s) => {
    if (seen.has(s.url)) return false;
    seen.add(s.url);
    return true;
  });
}

function withDisclaimer(text: string, disclaimer: string | null): string {
  return disclaimer ? `${text}\n\n${disclaimer}` : text;
}

export async function getReply(
  moduleId: ModuleId,
  message: string,
  history: HistoryTurn[],
): Promise<ChatReply> {
  const info = MODULES[moduleId];
  const hits = searchKnowledge(moduleId, message, 3);

  if (hits.length === 0) {
    return {
      reply: withDisclaimer(
        "I could not find verified information on that in my knowledge base yet. Try rephrasing your question, or check the official sources listed below.",
        info.disclaimer,
      ),
      sources: info.portals,
      mode: "none",
    };
  }

  const sources = uniqueSources(hits.flatMap((h) => h.sources));
  const context = hits
    .map((h, i) => `[${i + 1}] ${h.title}: ${h.answer}`)
    .join("\n\n");

  const aiText = await generateWithGemini({
    moduleTitle: info.title,
    question: message,
    context,
    history,
  });

  if (aiText) {
    return { reply: withDisclaimer(aiText, info.disclaimer), sources, mode: "llm" };
  }

  // Works without any API key: answer from the curated knowledge base.
  const [primary, ...related] = hits;
  let text = primary.answer;
  if (related.length > 0) {
    text += `\n\nRelated topics: ${related.map((r) => r.title).join("; ")}.`;
  }
  return { reply: withDisclaimer(text, info.disclaimer), sources, mode: "kb" };
}
