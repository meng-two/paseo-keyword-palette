# paseo-keyword-palette

[English](README.md)

`~/.claude/CLAUDE.md`의 키워드 표를 [Paseo](https://paseo.sh) 컴포저 위 팝오버로 보여 주고, 클릭하면 삽입하는 플러그인.

## 설치

```bash
paseo plugin add git:meng-two/paseo-keyword-palette
```

데몬에서 플러그인이 켜져 있어야 한다(**Settings → Plugins → Enable plugins**). Paseo `>=0.20.0`.

## 사용

| 방법 | 동작 |
|---|---|
| 컴포저의 **키워드** 필 | 팔레트 열기 |
| Ctrl+Space | 현재 에이전트의 팔레트 열기/닫기 |
| 행 클릭 | 키워드(+공백)를 컴포저에 삽입하고 포커스 |

## 표 형식

데몬이 `## 키워드` 제목 아래의 마크다운 표를 다음 제목이나 `---` 전까지 읽는다.

```markdown
## 키워드

| 키워드 | 동작 |
|---|---|
| `asrt` (단락 태그) | ... |
| `wc`, `wc{N}` | ... |
```

- 첫 열의 백틱 단어가 키워드, 첫 번째가 삽입된다.
- 첫 열의 나머지 텍스트는 보조 설명으로 표시.
- 백틱 단어가 없는 행은 건너뛴다.

## 주의

- **데몬 PC**의 `~/.claude/CLAUDE.md`를 읽고, 파일이 바뀔 때만 다시 읽는다.
- 읽기 전용, CLAUDE.md를 수정하지 않는다.
