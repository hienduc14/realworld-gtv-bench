import { test } from 'node:test';
import { deepStrictEqual } from 'node:assert';
import { filterDrinks } from '../app/filter.js';
test('lọc theo loại và trở về tất cả', () => {
  const drinks = [{ category: 'Trà' }, { category: 'Cà phê' }];
  deepStrictEqual(filterDrinks(drinks, 'Trà'), [drinks[0]]);
  deepStrictEqual(filterDrinks(drinks, 'Tất cả'), drinks);
  deepStrictEqual(filterDrinks(drinks, 'Khác'), []);
});
