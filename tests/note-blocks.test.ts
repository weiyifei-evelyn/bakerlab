import { describe, it, expect } from 'vitest';
import { noteBlocks } from '../src/lib/note-blocks';

describe('noteBlocks', () => {
  it('turns lines ending with a colon into headings and "·" lines into list items', () => {
    expect(noteBlocks('想换口味：\n· 黑麦面包版：用等量黑麦面包。\n· 浓缩汁版：兑到 3 L。')).toEqual([
      { kind: 'head', text: '想换口味' },
      { kind: 'item', label: '黑麦面包版', text: '用等量黑麦面包。' },
      { kind: 'item', label: '浓缩汁版', text: '兑到 3 L。' },
    ]);
  });
  it('bolds a short label before the first colon on a normal line', () => {
    expect(noteBlocks('时间：全程约 3 天（70.5 小时）：焖泡 16.5 小时')).toEqual([
      { kind: 'line', label: '时间', text: '全程约 3 天（70.5 小时）：焖泡 16.5 小时' },
    ]);
    expect(noteBlocks('Timeline: about 3 days (70.5 hours): 16.5 hours steeping')).toEqual([
      { kind: 'line', label: 'Timeline', text: 'about 3 days (70.5 hours): 16.5 hours steeping' },
    ]);
  });
  it('leaves lines without a short label alone', () => {
    expect(noteBlocks('发酵千万别着急！一发、二发给够时间，基本不会失败。')).toEqual([
      { kind: 'line', text: '发酵千万别着急！一发、二发给够时间，基本不会失败。' },
    ]);
    // "1:1" 不是标签分隔
    expect(noteBlocks('· Mix 1:1 syrup into the glass first, then pour.')).toEqual([
      { kind: 'item', text: 'Mix 1:1 syrup into the glass first, then pour.' },
    ]);
    // 冒号前太长，不当标签
    expect(noteBlocks('Rolling the mochi in cookie crumbs instead of rice flour saves a step: and adds crunch.')[0]).toEqual({
      kind: 'line',
      text: 'Rolling the mochi in cookie crumbs instead of rice flour saves a step: and adds crunch.',
    });
  });
  it('skips blank lines', () => {
    expect(noteBlocks('A\n\nB')).toEqual([
      { kind: 'line', text: 'A' },
      { kind: 'line', text: 'B' },
    ]);
  });
});
