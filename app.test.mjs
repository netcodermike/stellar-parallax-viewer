import assert from 'node:assert/strict';

import test from 'node:test';
import {observe, inferDistance} from './app.mjs';
test('a star at one parsec has one arcsecond of parallax', () => {
  assert.deepEqual(observe(1), {angle:1,separation:2,lightYears:3.262,first:-1,second:1});
});
test('apparent shift gets smaller for farther stars and recovers distance', () => {
  assert.ok(observe(2).separation > observe(8).separation);
  assert.equal(inferDistance(observe(2.5).separation), 2.5);
  assert.throws(() => inferDistance(0));
  assert.throws(() => observe(Infinity));
});
