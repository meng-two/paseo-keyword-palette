import type { PluginServerContext } from "@getpaseo/plugin/server";
import { listKeywords } from "./server/keywords";
import { keywordsRpc } from "./shared/keywords";

export default function contribute(server: PluginServerContext) {
  server.handle(keywordsRpc, listKeywords);
  return () => {};
}
