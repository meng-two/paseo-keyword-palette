import { defineRpc } from "@getpaseo/plugin";
import { z } from "zod";

export const keywordSchema = z.object({
  /** Backtick-quoted keywords in the first column, e.g. ["wc", "wc{N}"]. The first is inserted. */
  keys: z.array(z.string()),
  /** Non-keyword text left in the first column, e.g. "(단락 태그)". */
  note: z.string(),
  description: z.string(),
});

export type Keyword = z.infer<typeof keywordSchema>;

export const keywordsRpc = defineRpc({
  name: "keywords.list",
  input: z.object({}),
  output: z.object({
    path: z.string(),
    keywords: z.array(keywordSchema),
    error: z.string().nullable(),
  }),
});
