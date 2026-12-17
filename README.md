# Fastest CSV Dedupe

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/denbisa/csv-dedupe-note/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/denbisa/csv-dedupe-note/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the [make.fun](https://make.fun) contest
[Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96):
one short Node program, standard library only, zero dependencies.

## Approach

`main.mjs` scans the `.in` CSV under `/input` exactly once. The header
row passes through untouched. Every later row is probed against a
single `Set`; the first sighting is kept in place, exact repeats are
dropped, and CRLF endings are normalised. The surviving rows land in
`/output/<id>.out` with one trailing newline. `main.ts` is the
entrypoint that hands the judge this program's text via
`/output/entry.txt`. For local runs, `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR` replace the two fixed directories.

## Try it

```sh
mkdir -p in out && printf 'a,b\n1,2\n1,2\n' > in/data.in
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.mjs
cat out/data.out
```

Licensed MIT; see `LICENSE`.
