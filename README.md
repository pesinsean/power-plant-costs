# Power plant costs

[![Test](https://github.com/pesinsean/power-plant-costs/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/power-plant-costs/actions/workflows/test.yml)

What does a megawatt-hour cost from an old coal plant, a new gas plant, a new wind farm and a new solar farm? And what changes the answer?

**Answer:** new gas now costs about as much as wind and solar. When a gas plant cost $875 per kilowatt to build, its power cost about $37 per megawatt-hour, against $50 for wind. At the roughly $2,000 utilities now report, it costs about $55.

**[Open the interactive page](https://pesinsean.github.io/power-plant-costs/)**

[![The power plant costs page: stacked cost bars for old coal, new gas, wind and solar](docs/screenshot.png)](https://pesinsean.github.io/power-plant-costs/)

## Background

This started in a Duke course on energy technology (ENV 631) that I took in spring 2026. It's a solo project, done after the class with current public data and published in December 2026. There's no original paper to link, and the course assignment isn't included.

## What's here

| File | What it does |
|---|---|
| `costs.js` | The levelized cost model and its inputs |
| `index.html` | The interactive page. Open it in a browser |
| `tests/costs.test.js` | Checks the math, and compares results with figures EIA published |

## Run the tests

```bash
node tests/costs.test.js
```

The tests need Node.js (CI uses version 22) and no packages.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

## Inputs (2024 dollars)

| | Old coal | New gas | New wind | New solar |
|---|---|---|---|---|
| Building cost, $/kW | paid off | 2,000 (EIA: 875) | 1,626 | 1,379 |
| Fixed upkeep, $/kW a year | | 15.75 | 33.55 | 22.91 |
| Variable upkeep, $/MWh | 12.79 | 3.39 | 0 | 0 |
| Heat rate, Btu/kWh | 10,777 | 6,226 | | |
| Share of the year it runs | 42.6% | 60.5% | 38% | 27% |

Fuel costs $2.47 per million Btu for coal and $2.76 for gas (2024 averages). Building costs are paid off over 30 years at 7.25%, close to the 7.27% EIA uses in its 2026 outlook.

## Method

The cost of a megawatt-hour is four parts added together: the yearly loan payment on the building cost, fixed upkeep, variable upkeep and fuel. The first two are spread over the hours the plant runs, so a plant that runs more costs less per megawatt-hour.

## Check against published numbers

| | This model, $/MWh | Published, $/MWh | Difference |
|---|---|---|---|
| New solar | 57.86 | 54.35 (EIA 2026, without transmission) | 6% higher |
| New wind | 50.44 | 53.97 (EIA 2026, without transmission) | 7% lower |
| Old coal | 39.41 | 41.31 (EIA, utilities' 2024 spending) | 5% lower |

New gas isn't checked the same way. The $2,000 building cost is much higher than EIA's $875, which is the point of the comparison.

## Limits

- Wind and solar can't run on demand, so cost per megawatt-hour doesn't show their full value to the grid.
- Power line connections, taxes and tax credits aren't included.
- The result depends on how often the gas plant runs. At 87% of the time and 2024 gas prices, gas is still cheaper than wind.
- The $2,000 figure comes from GridLab, a group that supports clean energy. IRENA reports about $2,400 for U.S. plants.

## Sources

- EIA, Annual Energy Outlook 2025 assumptions (Electricity Market Module, Table 3)
- EIA, Annual Energy Outlook 2026 levelized cost report
- EIA, Electric Power Annual 2024 (Tables 7.1, 8.1 and 8.4) and 2024 capacity factors
- EIA, carbon dioxide emissions coefficients
- GridLab (2025) and IRENA (2026) on recent gas plant costs

Built with Claude.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). The input figures belong to the sources listed above.
