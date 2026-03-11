import { NextRequest, NextResponse } from "next/server";
import { extractItems, extractItemsWithAI } from "@/lib/extractItems";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "text required" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    let items;
    if (apiKey) {
      items = await extractItemsWithAI(text, apiKey);
    } else {
      items = extractItems(text);
    }

    return NextResponse.json({ items, method: apiKey ? "ai" : "heuristic" });
  } catch (err) {
    console.error("Extract error:", err);
    return NextResponse.json({ error: "Extraction failed" }, { status: 500 });
  }
}
