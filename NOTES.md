# Notes — Cutest Cat Photo Contest

- **Pool slug:** u-mfnakmal-cutest-cat-photo-contest-a8f65d39
- **Pool title:** Cutest Cat Photo Contest
- **Pool URL:** https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39
- **Program:** program/v1
- **Entry fee:** null
- **Deadline:** 2026-12-06T18:55:00Z

## Brief (quoted)

> Each entrant makes one picture of their own cat, a photo, a drawing or an illustration, and submits it, the cuter and more charming the better. A judge model compares pictures two at a time, putting cuteness of the cat first, then charm of the moment, picture quality, originality and warmth.

## 雷区 checklist (item-by-item, measured)

- [x] ONE picture only — repo bundles exactly one image, `entry.jpg`; the program emits exactly one output file, `entry.png`.
- [x] Illustration expressly allowed — entry is a watercolor-style illustration (no text, no logo, no people), permitted by the brief.
- [x] Format PNG or JPEG — `entry.jpg` is JPEG (signature FF D8 FF verified in `main.ts` and by `file`: "JPEG image data, baseline, 1024x683").
- [x] Size ≤ 1 MiB (1,048,576 bytes) — measured **212,710 bytes** ✅
- [x] Dimensions ≤ 1024×1024 px — measured **1024×683 px** ✅
- [x] Image sha256 — `084329ce573feb99f9b2aa3dd4e0482869c318b3afe1b1e39822d79ea70d834b`
- [x] Program writes the image to `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback `/output/entry.png`) — implemented in `main.ts`; output bytes are the exact bytes of `entry.jpg`.
- [x] No network — `main.ts` performs no network calls.
- [x] Deterministic — two runs byte-identical (see real-run record below; `cmp` clean, sha256 equal).
- [x] Node stdlib only in `main.ts` — imports only `node:fs`, `node:path`, `node:url`.

## Compliance notes

- Entry fee is null — no payment involved.
- Node.js standard library only; no dependencies, no `package.json` needed.
- No network access at build or run time.
- The generated source image (1920×1280) was resized to 1024×683 and re-encoded as JPEG (quality 88) to satisfy the dimension and size caps; final measured values are those listed above.

## Real-run record

Fresh temp dir `/tmp/cat-run-CynqQH/run` containing ONLY copies of `main.ts` + `entry.jpg` (Node v24.22.1):

```
$ MAKEFUN_OUTPUT_DIR=/tmp/cat-run-CynqQH/out1 node main.ts
/tmp/cat-run-CynqQH/out1/entry.png
exit=0

$ MAKEFUN_OUTPUT_DIR=/tmp/cat-run-CynqQH/out2 node main.ts
/tmp/cat-run-CynqQH/out2/entry.png
exit=0

$ cmp /tmp/cat-run-CynqQH/out1/entry.png entry.jpg   # identical (no output)
$ cmp /tmp/cat-run-CynqQH/out2/entry.png entry.jpg   # identical (no output)
$ cmp /tmp/cat-run-CynqQH/out1/entry.png /tmp/cat-run-CynqQH/out2/entry.png  # identical (no output)

$ sha256sum entry.jpg out1/entry.png out2/entry.png
084329ce573feb99f9b2aa3dd4e0482869c318b3afe1b1e39822d79ea70d834b  (all three, identical)
```

**Verdict: PASS** — both runs exit 0, both outputs byte-identical to `entry.jpg` (212,710 bytes each).
