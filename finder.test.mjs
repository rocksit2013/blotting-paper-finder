import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const BPF = require('./finder.js');

const scenarios = ['everyday', 'makeup', 'mirror', 'event'];
const scents = ['unscented', 'greentea', 'rose', 'mix'];
const usages = ['light', 'moderate', 'heavy'];
const goals = ['freeship', 'trial'];

let total = 0;
for (const scenario of scenarios) {
  for (const scent of scents) {
    for (const usage of usages) {
      for (const goal of goals) {
        const res = BPF.recommend({ scenario, scent, usage, goal });
        total++;
        if (goal === 'trial') {
          assert.equal(res.primary.sheets, 100, `Trial returned ${res.primary.sheets}ct for ${scenario}/${scent}/${usage}`);
          assert.equal(res.primary.freeShippingUnlocked, false);
          if (scenario === 'mirror' && scent === 'greentea') {
            assert.equal(res.primary.sku, 'PC-KIT-GT-100');
            assert.ok(res.primary.url.includes('attribute_paper-type=Green%20Tea'));
          }
          if (scenario === 'mirror' && scent === 'rose') {
            assert.equal(res.primary.sku, 'PC-KIT-RS-100');
            assert.ok(res.primary.url.includes('attribute_paper-type=Rose'));
          }
          if (scenario === 'mirror' && scent === 'unscented') {
            assert.equal(res.primary.sku, 'PC-KIT-BC-100');
            assert.ok(res.primary.url.includes('attribute_paper-type=Bamboo%20Charcoal'));
          }
        } else {
          assert.equal(res.primary.freeShippingUnlocked, true);
          assert.ok(res.primary.price >= 24.95);
        }
      }
    }
  }
}
assert.equal(total, 96);
console.log('blotting-paper-finder v1.0.2 tests PASSED across all 96/96 combinations!');
