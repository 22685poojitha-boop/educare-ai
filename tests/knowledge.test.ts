import { describe, expect, it } from "vitest";
import { searchKnowledge, tokenize } from "@/lib/knowledge";

describe("tokenize", () => {
  it("drops stopwords and short tokens", () => {
    expect(tokenize("what is the age limit")).toEqual(["age", "limit"]);
  });
});

describe("searchKnowledge", () => {
  it("finds scholarship guidance in the education module", () => {
    const hits = searchKnowledge("education", "Which scholarships can I apply for?");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].id).toBe("edu-scholarships");
  });

  it("only returns entries from the requested module", () => {
    const hits = searchKnowledge("law", "how do I file an RTI application");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((h) => h.module === "law")).toBe(true);
  });

  it("does not match short keywords inside longer words", () => {
    const hits = searchKnowledge("career", "Can you explain full stack development?");
    expect(hits.some((h) => h.id === "career-ai-roadmap")).toBe(false);
  });

  it("returns nothing for unrelated text", () => {
    expect(searchKnowledge("career", "xyzzy qwerty")).toEqual([]);
  });
});
