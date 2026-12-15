[![a](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/competitions/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![a](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/stfu-onad/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/rank.svg)](https://make.fun/competitions/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![a](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/stfu-onad/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/reward.svg)](https://make.fun/competitions/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

# Fastest Nested JSON Flattener to Dotted CSV

Flattens a JSON array of nested objects into a deterministic dotted-column
CSV table, in Node.js (standard library only).

`main.ts` loads `main.mjs`, which parses the input once, walks each row
recursively assigning column indices in first-seen order, and stores each
row as flat index/cell pairs with cells already CSV-quoted where needed
(arrays keep their compact JSON text, null and missing fields are empty).
Column names are then sorted with JavaScript's default string order and
each row is emitted by scattering its pairs into a sparse cell array.

Entry for the make.fun bounty
[u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/competitions/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce).
