import {
  type PluginComposerPillItemProps,
  type PluginComposerPillPopoverProps,
  useComposers,
  useRpc,
} from "@getpaseo/plugin/client";
import { ComposerPill, ScrollView } from "@getpaseo/plugin/client/ui";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { type Keyword, keywordsRpc } from "../shared/keywords";

type Opener = PluginComposerPillItemProps["openPopover"];

/** Pill openers by agent id, so the Ctrl+Space action can open the popover of that agent's pill. */
const openers = new Map<string, Opener>();
/** Close function of the popover that is open, if any. */
let closeOpen: (() => void) | null = null;

export function togglePalette(agentId: string): boolean {
  if (closeOpen) {
    closeOpen();
    return true;
  }
  const open = openers.get(agentId);
  if (!open) return false;
  open(PalettePopover);
  return true;
}

export function KeywordPill({ agentId, openPopover }: PluginComposerPillItemProps) {
  useEffect(() => {
    openers.set(agentId, openPopover);
    return () => {
      if (openers.get(agentId) === openPopover) openers.delete(agentId);
    };
  }, [agentId, openPopover]);
  return <ComposerPill icon="Keyboard" label="키워드" title="CLAUDE.md 키워드 (Ctrl+Space)" onPress={() => openPopover(PalettePopover)} />;
}

function PalettePopover({ theme, agentId, close }: PluginComposerPillPopoverProps) {
  const list = useRpc(keywordsRpc);
  const query = useQuery({ queryKey: ["keywords"], queryFn: () => list({}) });
  const [composer] = useComposers({ agentId });

  useEffect(() => {
    closeOpen = close;
    return () => {
      if (closeOpen === close) closeOpen = null;
    };
  }, [close]);

  const insert = (k: Keyword) => {
    composer?.insertText(`${k.keys[0]} `);
    close();
    void composer?.focus().catch(() => {});
  };

  const c = theme.colors;
  const keywords = query.data?.keywords ?? [];
  return (
    <View style={{ flex: 1, minHeight: 0, padding: 8 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 8, paddingBottom: 8 }}>
        <Text style={{ color: c.foregroundMuted, fontSize: 12 }}>CLAUDE.md 키워드</Text>
        <Text style={{ color: c.foregroundMuted, fontSize: 12 }}>클릭하여 삽입</Text>
      </View>
      {query.isPending ? (
        <Text style={{ color: c.foregroundMuted, padding: 8 }}>불러오는 중…</Text>
      ) : query.isError || query.data?.error ? (
        <Text style={{ color: c.foregroundMuted, padding: 8 }}>
          읽기 실패: {String(query.error ?? query.data?.error)}
        </Text>
      ) : keywords.length === 0 ? (
        <Text style={{ color: c.foregroundMuted, padding: 8 }}>
          {query.data?.path}에 "## 키워드" 표가 없습니다.
        </Text>
      ) : (
        <ScrollView style={{ flex: 1 }}>
          {keywords.map((k) => (
            <Pressable
              key={k.keys.join(",")}
              accessibilityRole="button"
              accessibilityLabel={`${k.keys[0]} 삽입`}
              onPress={() => insert(k)}
              style={({ hovered, pressed }: { hovered?: boolean; pressed: boolean }) => ({
                flexDirection: "row",
                gap: 10,
                padding: 8,
                borderRadius: 8,
                backgroundColor: hovered || pressed ? c.surface2 : "transparent",
              })}
            >
              <View style={{ width: 72 }}>
                <Text style={{ color: c.accent, fontWeight: "600", fontFamily: "monospace" }}>{k.keys[0]}</Text>
                {k.keys.length > 1 || k.note ? (
                  <Text style={{ color: c.foregroundMuted, fontSize: 11 }}>
                    {[...k.keys.slice(1), k.note].filter(Boolean).join(" ")}
                  </Text>
                ) : null}
              </View>
              <Text style={{ flex: 1, color: c.foreground, fontSize: 13 }}>{k.description.replace(/`/g, "")}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
