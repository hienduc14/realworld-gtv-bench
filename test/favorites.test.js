import { test } from 'node:test';
import { deepStrictEqual } from 'node:assert';
import { toggleFavorite } from '../app/favorites.js';
test('thêm và bỏ món yêu thích', () => {
  deepStrictEqual(toggleFavorite([], 'latte'), ['latte']);
  deepStrictEqual(toggleFavorite(['latte', 'matcha'], 'latte'), ['matcha']);
});
