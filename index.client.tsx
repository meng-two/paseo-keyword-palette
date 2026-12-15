import type { PluginClientContext } from "@getpaseo/plugin/client";
import { KeywordPill, togglePalette } from "./client/palette";

export default function contribute(client: PluginClientContext) {
  const removers = [
    client.addComposerPillItem({ id: "keywords", title: "키워드", Component: KeywordPill }),
    client.addAction({
      id: "keywords.toggle",
      title: "CLAUDE.md 키워드 팔레트",
      icon: "Keyboard",
      context: "agent",
      run({ agent }) {
        togglePalette(agent.id);
      },
    }),
    client.addKeybinding({ action: "keywords.toggle", combo: "Ctrl+Space" }),
  ];
  return () => removers.forEach((remove) => remove());
}
