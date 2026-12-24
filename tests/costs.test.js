// Run: node tests/costs.test.js
const assert = require('assert'),
  C = require('../costs.js');
let n = 0;
const t = (name, f) => {
    f();
    n++;
    console.log('ok', name);
  },
  near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
t('a loan payment matches the standard formula', () => near(C.payment(0.07, 30), 0.080586, 1e-6));
t('payments pay the loan off exactly', () => {
  let owed = 1;
  const p = C.payment(0.0725, 30);
  for (let i = 0; i < 30; i++) owed = owed * 1.0725 - p;
  near(owed, 0, 1e-9);
});
t('gas plant, worked by hand at $875', () => {
  const c = C.cost('gas', { gasBuild: 875, rate: 0.07 });
  near(c.fuel, 6.226 * 2.76, 1e-9);
  near(c.total, (875 * 0.080586 + 15.75) / (8.76 * 0.605) + 3.39 + 17.18376, 0.001);
});
t('the parts always add up, and fuel is never more than the total', () => {
  for (const k in C.PLANTS)
    for (const runs of [0.3, 0.6, 0.9])
      for (const gas of [1, 4, 12]) {
        const c = C.cost(k, { gasRuns: runs, gas, carbon: 50 });
        near(c.build + c.upkeep + c.fuel + c.carbon, c.total, 1e-9);
        assert.ok(c.fuel <= c.total);
      }
});
t('higher fuel, carbon and building costs never lower the total', () => {
  const b = C.cost('gas').total;
  for (const x of [{ gas: 5 }, { carbon: 20 }, { gasBuild: 2500 }, { rate: 0.09 }])
    assert.ok(C.cost('gas', x).total > b);
});
t('wind and solar are within 10% of EIA 2026 estimates before transmission', () => {
  near(C.cost('solar').total / (58.33 - 3.98), 1, 0.1);
  near(C.cost('wind').total / (56.75 - 2.78), 1, 0.1);
});
t(
  'old coal matches what utilities reported spending in 2024 (6.98 + 5.81 + 28.52 mills per kWh), within 5%',
  () => near(C.cost('coal').total / 41.31, 1, 0.05),
);
t('matching price really is break-even', () => {
  const b = C.gasBuildToMatch('wind');
  near(C.cost('gas', { gasBuild: b }).total, C.cost('wind').total, 1e-9);
});
console.log(n + ' checks passed');
