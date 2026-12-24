# Power plant costs

What does a megawatt-hour cost from an old coal plant, a new gas plant, a new wind farm and a new solar farm? And what changes the answer?

**Answer:** new gas now costs about as much as wind and solar. When a gas plant cost $875 per kilowatt to build, its power cost about $37 per megawatt-hour, against $50 for wind. At the roughly $2,000 utilities now report, it costs about $55.

**[Open the interactive page](https://claude.ai/artifact/T3TsSCp3Xq7ETe2ptco6Zj)**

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

## Inputs (2024 dollars)

| | Old coal | New gas | New wind | New solar |
|---|---|---|---|---|
| Building cost, $/kW | paid off | 2,000 (EIA: 875) | 1,626 | 1,379 |
| Fixed upkeep, $/kW a year | | 15.75 | 33.55 | 22.91 |
| Variable upkeep, $/MWh | 12.79 | 3.39 | 0 | 0 |
| Heat rate, Btu/kWh | 10,777 | 6,226 | | |
| Share of the year it runs | 42.6% | 60.5% | 38% | 27% |

Fuel costs $2.47 per million Btu for coal and $2.76 for gas (2024 averages). Building costs are paid off over 30 years at 7.25%, close to the 7.27% EIA uses in its 2026 outlook.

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

Sean Pesin first built a version of this cost model for a Duke course on energy technology (ENV 631) in spring 2026. Sean and Claude rebuilt it together with current public data. The course assignment isn't included.
