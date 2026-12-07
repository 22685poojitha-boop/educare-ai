import { NextResponse } from "next/server";
import { getReply, type ChatTurn } from "@/lib/respond";
import { isModuleId } from "@/lib/modules";

export const runtime = "nodejs";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_TURNS = 6;

function parseHistory(value: unknown): ChatTurn[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value)) return null;

  const turns: ChatTurn[] = [];
  for (const item of value.slice(-MAX_HISTORY_TURNS)) {
    if (typeof item !== "object" || item === null) return null;
    const { role, content } = item as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || content.length > MAX_MESSAGE_LENGTH) return null;
    turns.push({ role: role as ChatTurn["role"], content });
  }
  return turns;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "Body must be an object." }, { status: 400 });
  }

  const { module, message, history } = body as Record<string, unknown>;

  if (typeof module !== "string" || !isModuleId(module)) {
    return NextResponse.json({ error: "Unknown module." }, { status: 400 });
  }

  const text = typeof message === "string" ? message.trim() : "";
  if (!text || text.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: `Message must be between 1 and ${MAX_MESSAGE_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const parsedHistory = parseHistory(history);
  if (parsedHistory === null) {
    return NextResponse.json({ error: "Invalid history." }, { status: 400 });
  }

  const result = await getReply(module, text, parsedHistory);
  return NextResponse.json(result);
}
