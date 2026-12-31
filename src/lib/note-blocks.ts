/**
 * 把小贴士 / 复盘笔记的纯文字拆成好读的块：
 * 以冒号结尾的行是小标题，"·" 或 "- " 开头的行是列表项，冒号前的短标签加粗。
 */
export type NoteBlock = { kind: 'head'; text: string } | { kind: 'item' | 'line'; label?: string; text: string };

// 冒号前不超过这么长才算标签（中文按字，英文按字符）
const MAX_LABEL_ZH = 20;
const MAX_LABEL_EN = 40;

function splitLabel(s: string): { label?: string; text: string } {
  const zh = s.indexOf('：');
  const en = s.indexOf(': ');
  const seps = [
    zh > 0 ? { pos: zh, len: 1, max: MAX_LABEL_ZH } : null,
    en > 0 ? { pos: en, len: 2, max: MAX_LABEL_EN } : null,
  ].filter((x) => x !== null);
  if (seps.length === 0) return { text: s };
  const sep = seps.reduce((a, b) => (b.pos < a.pos ? b : a));
  const text = s.slice(sep.pos + sep.len).trim();
  if (sep.pos > sep.max || text === '') return { text: s };
  return { label: s.slice(0, sep.pos).trim(), text };
}

export function noteBlocks(text: string): NoteBlock[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line): NoteBlock => {
      const bullet = /^[·-]\s+/.exec(line);
      if (bullet) return { kind: 'item', ...splitLabel(line.slice(bullet[0].length)) };
      if (/[：:]$/.test(line)) return { kind: 'head', text: line.slice(0, -1).trim() };
      return { kind: 'line', ...splitLabel(line) };
    });
}
