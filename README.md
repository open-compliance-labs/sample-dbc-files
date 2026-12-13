# Sample CAN / CAN-FD `.dbc` Files & `.asc` Trace Fixtures (2026)

> **TL;DR:** Clean, MIT-licensed sample `.dbc` database files and Vector `.asc` hex trace logs for testing CAN 2.0B, 29-bit SAE J1939, OBD-II, 800V EV BMS, Robotics ESC, and German OEM (DE→EN) parsers—with zero NDA restrictions. Open any sample interactively in a browser-local 64-bit bit-matrix viewer (0 uploads) via **[DBCViz](https://dbcviz.com/)**.

## Included Sample `.dbc` Files

| Sample File | Protocol / Standard | Highlights | Inspect Online (Zero Upload) |
| --- | --- | --- | --- |
| [`dbc/ev-bms-800v.dbc`](dbc/ev-bms-800v.dbc) | CAN 2.0B (11-bit) | Intel (`@1`) + Motorola (`@0`) mix, signed two's-complement `PackCurrent`, `VAL_` enums, `CM_` comments | [Open 64-Bit Matrix &rarr;](https://dbcviz.com/?preset=ev-bms) |
| [`dbc/sae-j1939-truck.dbc`](dbc/sae-j1939-truck.dbc) | SAE J1939 (29-bit Ext) | `0x80000000` extended flag (`0x0CF004FE` / PGN 61444 EEC1 & ET1) | [Open 64-Bit Matrix &rarr;](https://dbcviz.com/?preset=j1939-truck) |
| [`dbc/obd2-powertrain.dbc`](dbc/obd2-powertrain.dbc) | ISO 15765 OBD-II | `0x7DF` request / `0x7E8` response, Motorola RPM + offset temp | [Open 64-Bit Matrix &rarr;](https://dbcviz.com/?preset=obd2-powertrain) |
| [`dbc/robotics-drone-esc.dbc`](dbc/robotics-drone-esc.dbc) | Robotics / UAV CAN | 12-bit & 16-bit packed ESC phase current, MOSFET temp, fault bitmask | [Open 64-Bit Matrix &rarr;](https://dbcviz.com/?preset=robotics-esc) |
| [`dbc/german-oem-powertrain.dbc`](dbc/german-oem-powertrain.dbc) | German OEM (Bosch/VW style) | Real German signal stems (`Motordrehzahl`, `Kuehlmitteltemp`, `Kl15_Status`, `Ladezustand`) for DE→EN testing | [Open + Translate DE→EN &rarr;](https://dbcviz.com/?preset=german-oem) |
| [`traces/ev-bms-sample.asc`](traces/ev-bms-sample.asc) | Vector ASCII `.asc` | 13 frames matching `0x100` (`BMS_PackStatus`) for oscilloscope waveform plotting | [Plot Waveforms Online &rarr;](https://dbcviz.com/can-log-plotter) |

## Quick Validation

```bash
node --test validate.test.mjs
```

## Companion Tools

- **Browser-Local 64-Bit DBC Viewer & Matrix**: [dbcviz.com](https://dbcviz.com/) (macOS / Windows / Linux, zero file upload)
- **Side-by-Side Structural DBC Diff**: [dbcviz.com/dbc-compare](https://dbcviz.com/dbc-compare)
- **Automated GitHub Actions PR Diff Gate (MIT)**: [open-compliance-labs/dbc-diff-action](https://github.com/open-compliance-labs/dbc-diff-action)
- **DBC to C99 / Python / Rust Codegen**: [dbcviz.com/dbc-to-code](https://dbcviz.com/dbc-to-code)

## License

MIT License — free to embed in unit tests, CI pipelines, Formula SAE docs, and university coursework.
