export interface ExtractedItem {
  type: "action" | "decision" | "requirement";
  text: string;
  assignee?: string;
  dueDate?: string;
  confidence: "high" | "medium" | "low";
}

const ACTION_PREFIXES = [
  /^TODO[:\s]/i,
  /^ACTION[:\s]/i,
  /^TASK[:\s]/i,
  /^AP[:\s]/i,
  /^\[\s*\]/,
  /^-\s*\[\s*\]/,
  /^\*\s*\[\s*\]/,
];

const DECISION_PREFIXES = [
  /^DECISION[:\s]/i,
  /^DECIDED[:\s]/i,
  /^WE DECIDED/i,
  /^RESOLVED[:\s]/i,
];

const REQUIREMENT_PREFIXES = [
  /^MUST[:\s]/i,
  /^SHOULD[:\s]/i,
  /^REQUIREMENT[:\s]/i,
  /^REQ[:\s]/i,
];

const ACTION_PHRASES = [
  /\bneed to\b/i,
  /\bshould\b/i,
  /\bmust\b/i,
  /\bwill\b/i,
  /\bplease\b/i,
  /\bassigned to\b/i,
  /\bowner[:\s]/i,
  /\bresponsible[:\s]/i,
  /\bfollow up\b/i,
  /\bfollow-up\b/i,
  /\baction item\b/i,
  /\bto do\b/i,
  /\bto-do\b/i,
  /\bdue\b/i,
  /\bdeadline\b/i,
  /\bby [a-z]+ \d{1,2}/i,
  /\bby (monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i,
  /\bby (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  /\bdeliver\b/i,
  /\bcomplete\b/i,
  /\bfinish\b/i,
  /\bfix\b/i,
  /\bupdate\b/i,
  /\breview\b/i,
  /\bcheck\b/i,
  /\bverify\b/i,
  /\btest\b/i,
  /\bdeploy\b/i,
  /\bsubmit\b/i,
  /\bsend\b/i,
  /\bwrite\b/i,
  /\bcreate\b/i,
  /\bschedule\b/i,
  /\bmeet\b/i,
  /\bdiscuss\b/i,
];

const MENTION_PATTERN = /@[a-zA-Z0-9_\-\.]+/g;
const NUMBERED_ITEM = /^\d+[.)]\s+/;
const BULLET_ITEM = /^[-*•]\s+/;

function extractAssignee(line: string): string | undefined {
  const mentions = line.match(MENTION_PATTERN);
  if (mentions && mentions.length > 0) return mentions[0].replace("@", "");
  const ownerMatch = line.match(/(?:assigned to|owner[:\s]+|responsible[:\s]+)\s*([A-Z][a-z]+(?:\s[A-Z][a-z]+)?)/i);
  if (ownerMatch) return ownerMatch[1];
  return undefined;
}

function extractDueDate(line: string): string | undefined {
  const datePatterns = [
    /\bby\s+(\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?)/i,
    /\bdue[:\s]+(\d{1,2}[\/\-]\d{1,2}(?:[\/\-]\d{2,4})?)/i,
    /\bby\s+((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}(?:,?\s*\d{4})?)/i,
    /\bdue\s+((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2}(?:,?\s*\d{4})?)/i,
    /\bby\s+((?:monday|tuesday|wednesday|thursday|friday|saturday|sunday))/i,
    /\bEOD\b/i,
    /\bEOW\b/i,
    /\bend of week\b/i,
    /\bend of day\b/i,
  ];
  for (const pattern of datePatterns) {
    const match = line.match(pattern);
    if (match) return match[1] || match[0];
  }
  return undefined;
}

function cleanText(line: string): string {
  return line
    .replace(ACTION_PREFIXES.map(() => "").join("") || "", "")
    .replace(/^(TODO|ACTION|TASK|AP|DECISION|DECIDED|MUST|SHOULD|REQUIREMENT|REQ)[:\s]*/i, "")
    .replace(MENTION_PATTERN, "")
    .replace(/\[\s*\]/g, "")
    .replace(/^\s*[-*•]\s*/, "")
    .replace(/^\d+[.)]\s*/, "")
    .trim();
}

export function extractItems(text: string): ExtractedItem[] {
  const lines = text.split("\n").map((l) => l.trim()).filter((l) => l.length > 3);
  const results: ExtractedItem[] = [];
  const seen = new Set<string>();

  for (const line of lines) {
    // Check for decision prefixes
    for (const prefix of DECISION_PREFIXES) {
      if (prefix.test(line)) {
        const cleaned = cleanText(line);
        if (cleaned.length > 3 && !seen.has(cleaned.toLowerCase())) {
          seen.add(cleaned.toLowerCase());
          results.push({
            type: "decision",
            text: cleaned,
            assignee: extractAssignee(line),
            confidence: "high",
          });
        }
        break;
      }
    }

    // Check for requirement prefixes
    let isRequirement = false;
    for (const prefix of REQUIREMENT_PREFIXES) {
      if (prefix.test(line)) {
        const cleaned = cleanText(line);
        if (cleaned.length > 3 && !seen.has(cleaned.toLowerCase())) {
          seen.add(cleaned.toLowerCase());
          results.push({
            type: "requirement",
            text: cleaned,
            assignee: extractAssignee(line),
            confidence: "high",
          });
        }
        isRequirement = true;
        break;
      }
    }
    if (isRequirement) continue;

    // Check for action prefixes
    let isAction = false;
    for (const prefix of ACTION_PREFIXES) {
      if (prefix.test(line)) {
        const cleaned = cleanText(line);
        if (cleaned.length > 3 && !seen.has(cleaned.toLowerCase())) {
          seen.add(cleaned.toLowerCase());
          results.push({
            type: "action",
            text: cleaned,
            assignee: extractAssignee(line),
            dueDate: extractDueDate(line),
            confidence: "high",
          });
        }
        isAction = true;
        break;
      }
    }
    if (isAction) continue;

    // Check for @mentions (strong action signal)
    if (MENTION_PATTERN.test(line)) {
      MENTION_PATTERN.lastIndex = 0;
      const cleaned = cleanText(line);
      if (cleaned.length > 3 && !seen.has(cleaned.toLowerCase())) {
        seen.add(cleaned.toLowerCase());
        results.push({
          type: "action",
          text: line.trim(),
          assignee: extractAssignee(line),
          dueDate: extractDueDate(line),
          confidence: "high",
        });
      }
      continue;
    }
    MENTION_PATTERN.lastIndex = 0;

    // Check for numbered items in lists
    if (NUMBERED_ITEM.test(line) || BULLET_ITEM.test(line)) {
      const cleaned = cleanText(line);
      if (cleaned.length > 5 && !seen.has(cleaned.toLowerCase())) {
        // Check if it sounds like an action
        const hasActionPhrase = ACTION_PHRASES.some((p) => p.test(cleaned));
        if (hasActionPhrase) {
          seen.add(cleaned.toLowerCase());
          results.push({
            type: "action",
            text: cleaned,
            assignee: extractAssignee(cleaned),
            dueDate: extractDueDate(cleaned),
            confidence: "medium",
          });
        }
      }
      continue;
    }

    // Medium confidence: lines with action phrases
    const matchedPhrases = ACTION_PHRASES.filter((p) => p.test(line));
    if (matchedPhrases.length >= 2) {
      const cleaned = line.trim();
      if (cleaned.length > 10 && cleaned.length < 300 && !seen.has(cleaned.toLowerCase())) {
        seen.add(cleaned.toLowerCase());
        results.push({
          type: "action",
          text: cleaned,
          assignee: extractAssignee(line),
          dueDate: extractDueDate(line),
          confidence: "medium",
        });
      }
    }
  }

  return results;
}

export async function extractItemsWithAI(text: string, apiKey: string): Promise<ExtractedItem[]> {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an expert project manager. Extract action items, decisions, and requirements from the provided text.
Return a JSON array with objects having these fields:
- type: "action" | "decision" | "requirement"
- text: the item text (concise, actionable)
- assignee: person name or @mention if mentioned (optional)
- dueDate: due date if mentioned (optional)
- confidence: "high" | "medium" | "low"

Focus on concrete actionable items. Return ONLY valid JSON array, no markdown.`,
          },
          {
            role: "user",
            content: text,
          },
        ],
        temperature: 0.1,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) throw new Error("OpenAI API error");
    const data = await response.json();
    const content = data.choices[0]?.message?.content || "[]";
    return JSON.parse(content);
  } catch {
    // Fall back to heuristics
    return extractItems(text);
  }
}
