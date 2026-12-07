import rawEntries from "@/data/knowledge.json";
import type { ModuleId } from "@/lib/modules";

export interface Source {
  label: string;
  url: string;
}

export interface KnowledgeEntry {
  id: string;
  module: ModuleId;
  title: string;
  keywords: string[];
  answer: string;
  sources: Source[];
}

const ENTRIES = rawEntries as KnowledgeEntry[];

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "is", "are", "be",
  "i", "my", "me", "what", "how", "can", "do", "does", "which", "with", "from",
  "that", "this", "it", "at", "as", "by", "about", "tell", "give", "please",
  "you", "your", "should", "if",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

// Matches a keyword as a whole phrase, so "ai" does not match "explain".
function hasPhrase(text: string, phrase: string): boolean {
  const escaped = phrase.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`).test(text);
}

export function scoreEntry(entry: KnowledgeEntry, query: string): number {
  const q = query.toLowerCase();
  const queryTokens = new Set(tokenize(query));
  let score = 0;

  for (const keyword of entry.keywords) {
    if (hasPhrase(q, keyword)) score += 3;
  }

  for (const token of tokenize(entry.title)) {
    if (queryTokens.has(token)) score += 2;
  }

  const answerTokens = new Set(tokenize(entry.answer));
  for (const token of queryTokens) {
    if (answerTokens.has(token)) score += 1;
  }

  return score;
}

export function searchKnowledge(moduleId: ModuleId, query: string, limit = 3): KnowledgeEntry[] {
  return ENTRIES.filter((entry) => entry.module === moduleId)
    .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
    .filter(({ score }) => score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
