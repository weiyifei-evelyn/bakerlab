import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { CATEGORIES } from '../src/lib/recipe-schema';
import { CATEGORY_KEY } from '../src/lib/category';
import { MESSAGES } from '../src/i18n/ui';

describe('CATEGORY_KEY', () => {
  it('every category has an ASCII key', () => {
    for (const c of CATEGORIES) expect(CATEGORY_KEY[c]).toMatch(/^[a-z]+$/);
    expect(CATEGORY_KEY['饼干']).toBe('cookies');
  });

  it('has the six categories, in chip order', () => {
    expect([...CATEGORIES]).toEqual(['蛋糕', '面包面点', '饼干', '甜点', '饮品', '其他']);
    expect(CATEGORY_KEY['面包面点']).toBe('bread');
    expect(CATEGORY_KEY['甜点']).toBe('dessert');
    expect(CATEGORY_KEY['饮品']).toBe('drinks');
  });

  it('every category has a tape color in base.css', () => {
    const css = readFileSync(new URL('../src/styles/base.css', import.meta.url), 'utf8');
    for (const c of CATEGORIES) {
      const key = CATEGORY_KEY[c];
      expect(css).toContain(`--tape-${key}:`);
      expect(css).toContain(`[data-cat='${key}']`);
    }
  });

  it('labels in both languages', () => {
    expect(MESSAGES.zh.category['面包面点']).toBe('面包面点');
    expect(MESSAGES.en.category['面包面点']).toBe('Breads & Buns');
    expect(MESSAGES.en.category['甜点']).toBe('Desserts');
    expect(MESSAGES.en.category['饮品']).toBe('Drinks');
  });
});
