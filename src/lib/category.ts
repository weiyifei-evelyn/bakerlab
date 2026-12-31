import type { Category } from './recipe-schema';

/** 分类的英文代号：CSS 里按分类上色时用它（CSS 里不能写中文）。 */
export type CategoryKey = 'cake' | 'bread' | 'cookies' | 'dessert' | 'drinks' | 'other';

export const CATEGORY_KEY: Record<Category, CategoryKey> = {
  蛋糕: 'cake',
  面包面点: 'bread',
  饼干: 'cookies',
  甜点: 'dessert',
  饮品: 'drinks',
  其他: 'other',
};
