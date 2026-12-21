const test = require('node:test');
const assert = require('node:assert/strict');
const catalog = require('../utils/catalog');

test('catalog defaults and literal search', () => {
  const result = catalog({ search: 'Apple (small)', maxPrice: '0' });
  assert.equal(result.page, 1);
  assert.equal(result.limit, 24);
  assert.equal(result.filter.pricePerUnit.$lte, 0);
  assert.equal(result.filter.name.$regex, 'Apple \\(small\\)');
});

test('invalid pagination and prices are rejected', () => {
  for (const query of [{page:'0'}, {limit:'61'}, {minPrice:'-1'}, {maxPrice:'NaN'},
    {minPrice:'8', maxPrice:'5'}, {search:['a']}]) {
    assert.throws(() => catalog(query));
  }
});
