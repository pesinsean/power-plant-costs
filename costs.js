// What a megawatt-hour costs from four kinds of power plant (levelized cost, before tax credits). 2024 dollars.
(function (root) {
  const PLANTS = {
    coal: {
      name: 'Old coal plant, already paid off',
      build: 0,
      fixed: 0,
      variable: 12.79,
      heat: 10777,
      fuel: 'coal',
      runs: 0.426,
    },
    gas: {
      name: 'New gas plant',
      build: 2000,
      fixed: 15.75,
      variable: 3.39,
      heat: 6226,
      fuel: 'gas',
      runs: 0.605,
    },
    wind: { name: 'New wind farm', build: 1626, fixed: 33.55, variable: 0, heat: 0, fuel: null, runs: 0.38 },
    solar: {
      name: 'New solar farm',
      build: 1379,
      fixed: 22.91,
      variable: 0,
      heat: 0,
      fuel: null,
      runs: 0.27,
    },
  }; // build $/kW; fixed upkeep $/kW a year; variable upkeep $/MWh; heat rate Btu/kWh; share of the year it runs
  const DEFAULTS = {
    coal: 2.47,
    gas: 2.76,
    carbon: 0,
    rate: 0.0725,
    years: 30,
    gasBuild: 2000,
    gasRuns: 0.605,
  };
  const CO2 = { coal: 95.99, gas: 52.91 }; // kg of CO2 per million Btu burned

  // Yearly payment on $1 borrowed for `years` at `rate`
  const payment = (rate, years) => (rate === 0 ? 1 / years : rate / (1 - (1 + rate) ** -years));
  function cost(key, inputs = {}) {
    const p = { ...DEFAULTS, ...inputs },
      x = { ...PLANTS[key] };
    if (key === 'gas') {
      x.build = p.gasBuild;
      x.runs = p.gasRuns;
    }
    const mwh = 8.76 * x.runs; // MWh a year from each kW
    const build = (x.build * payment(p.rate, p.years)) / mwh;
    const upkeep = x.fixed / mwh + x.variable;
    const mmbtu = x.heat / 1000; // million Btu burned per MWh
    const fuel = x.fuel ? mmbtu * p[x.fuel] : 0;
    const tons = x.fuel ? (mmbtu * CO2[x.fuel]) / 1000 : 0; // metric tons of CO2 per MWh
    const carbon = tons * p.carbon;
    return { build, upkeep, fuel, carbon, tons, total: build + upkeep + fuel + carbon };
  }
  // Gas plant building cost ($/kW) at which it matches another plant
  function gasBuildToMatch(key, inputs = {}) {
    const p = { ...DEFAULTS, ...inputs },
      other = cost(key, p).total,
      bare = cost('gas', { ...p, gasBuild: 0 }).total;
    return Math.max(0, ((other - bare) * 8.76 * p.gasRuns) / payment(p.rate, p.years));
  }
  const api = { PLANTS, DEFAULTS, CO2, payment, cost, gasBuildToMatch };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Costs = api;
})(this);
