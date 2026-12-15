# paseo-keyword-palette

[한국어](README.ko.md)

Shows the keyword table from your `~/.claude/CLAUDE.md` in a popover above the [Paseo](https://paseo.sh) composer. Click a keyword to insert it.

## Install

```bash
paseo plugin add git:meng-two/paseo-keyword-palette
```

Plugins must be enabled on the daemon (**Settings → Plugins → Enable plugins**). Requires Paseo `>=0.20.0`.

## Use

| Way | Action |
|---|---|
| **키워드** composer pill | Open the palette |
| Ctrl+Space | Toggle the palette for the current agent |
| Click a row | Insert the keyword (plus a space) into the composer and focus it |

## Table format

The daemon reads the markdown table under a `## 키워드` heading, up to the next heading or `---`:

```markdown
## 키워드

| 키워드 | 동작 |
|---|---|
| `asrt` (단락 태그) | ... |
| `wc`, `wc{N}` | ... |
```

- Backticked words in the first column are keywords; the first one is inserted.
- Other text in the first column shows as a note.
- Rows without a backticked word are skipped.

## Notes

- Reads `~/.claude/CLAUDE.md` on the **daemon machine**; re-read only when the file changes.
- Read-only; it never edits CLAUDE.md.
