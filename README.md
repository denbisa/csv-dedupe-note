# Fastest CSV Dedupe

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/denbisa/csv-dedupe-note/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/denbisa/csv-dedupe-note/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the [make.fun](https://make.fun) contest
[Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96):
one short Node program, standard library only, zero dependencies.

## Approach

`main.mjs` reads each `.in` CSV under `/input` in one pass. The header
passes through untouched; every later row gets exactly one `Set`
probe, so first sightings stay in place and exact repeats drop out.
CRLF endings are normalised, one trailing empty line is ignored, and
survivors land in `/output/<id>.out` with a final newline. `main.ts`
hands the judge this program's text via `/output/entry.txt`.

## Try it

```sh
printf 'a,b\n1,2\n1,2\n' > /input/data.in
node main.mjs && cat /output/data.out
```

Licensed MIT; see `LICENSE`.
