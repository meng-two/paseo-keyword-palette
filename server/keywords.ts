/// <reference types="node" />
import { readFile, stat } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import type { Keyword } from "../shared/keywords";

const CLAUDE_MD = join(homedir(), ".claude", "CLAUDE.md");

let cache: { mtimeMs: number; keywords: Keyword[] } | null = null;

/** Rows of the markdown table under the `## 키워드` heading. */
export function parseKeywords(markdown: string): Keyword[] {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((l) => /^##\s+키워드(\s|$)/.test(l.trim()));
  if (start < 0) return [];

  const result: Keyword[] = [];
  for (const line of lines.slice(start + 1)) {
    const t = line.trim();
    if (/^#{1,2}\s/.test(t) || t === "---") break;
    if (!t.startsWith("|")) continue;
    const cells = t.slice(1, t.endsWith("|") ? -1 : undefined).split("|").map((c) => c.trim());
    if (cells.length < 2 || /^:?-+:?$/.test(cells[0])) continue;
    const keys = [...cells[0].matchAll(/`([^`]+)`/g)].map((m) => m[1]);
    if (keys.length === 0) continue; // header row
    const note = cells[0].replace(/`[^`]+`/g, "").replace(/^[\s,]+|[\s,]+$/g, "");
    result.push({ keys, note, description: cells.slice(1).join(" | ") });
  }
  return result;
}

/** Re-reads CLAUDE.md only when its mtime changes. */
export async function listKeywords() {
  try {
    const { mtimeMs } = await stat(CLAUDE_MD);
    if (!cache || cache.mtimeMs !== mtimeMs) {
      cache = { mtimeMs, keywords: parseKeywords(await readFile(CLAUDE_MD, "utf8")) };
    }
    return { path: CLAUDE_MD, keywords: cache.keywords, error: null };
  } catch (e) {
    return { path: CLAUDE_MD, keywords: cache?.keywords ?? [], error: String(e) };
  }
}
