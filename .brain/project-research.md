# Featured project research

Reviewed 2026-10-19 through the connected GitHub tool. This is source review, not independent runtime verification. All three repositories are public. Statements below describe repository evidence; the owner subsequently confirmed sole authorship of all three projects and waived dates on 2026-10-19. Public demo/release readiness remains scoped by the evidence below. No screenshot/video files were found by common raster/video extensions in the reviewed trees.

## Harmonic Color Graph — lead AI engineering case study

Repository: https://github.com/siddsan7/HarmonicColorGraph
Reviewed tree: 1db9cbf6a2cc57c34e76ec2f9ff862a5b7e3aa38; latency results re-reviewed 2026-12-02 at main 34cd867719b79943ff9eec518d2b05a6fed6fc4f (the case study pins this).

- Harmonic intelligence workbench: chord/Roman-numeral analysis, corpus-backed next-chord recommendations, graph exploration, generation, similarity, playback, and a grounded assistant.
- Next.js frontend and FastAPI backend. Typed harmonic tools are shared across deterministic services and the LangGraph/Claude assistant; tools carry fact IDs/evidence. MCP exposes the tools too.
- Explanations stream claim by claim; each claim is validated against its cited evidence before it is sent, and invalid claims are dropped. Claude Haiku 5.5 drafts; Sonnet 5.5 runs once only if no claim validates, then deterministic fallback. A validated opening claim is sent before the model call; a read-only lookup runs in parallel with intent parsing; prompt caching on both models. Rate limits, conservative cost reservations, and audit records bound model use.
- Recommendation source implements offline-trained feature weights, bounded user intent, plausibility filtering, and diversity selection. Do not reduce this project to a chatbot wrapper.
- Dated production evaluation documents 40 cases, 100% schema validity/routing/tool correctness, and 75% intent match on only 12 intent-scored cases (9/12). A predeclared ten-query route-balanced median was 7,250.5 ms. The ten recommendation queries had a 10,734 ms median and failed the 8-second target; 12/40 responses used labeled fallbacks. These are scoped, historical reported results, not general guarantees or current independent measurements. Do not describe the intent metric as 30/40 or as a human musical-satisfaction measure.
- December 3, 2026 production check (`docs/eval/assistant-latency-production-2026-12-02.md`, HCG PR #98, main 0d005e7) is now the case study's lead evidence; see the last three rows of the progression table. Production enabled `HCG_LLM_FAST_EXPLANATION=true` on 2026-12-03. Medians and p95 are nearest-rank, as in the local study.
- November 29, 2026 latency study (`docs/eval/assistant-latency-2026-11-29.md`). Same 50 warm requests before (main 7a95f1f) and after (integrated 6d292d3), live Haiku/Sonnet 5.5, local uvicorn server with seeded tools and SQLite, client-measured over SSE. Full answer 5.03 → 2.27 s median, 8.63 → 3.99 s p95; suggestions 1.44 → 0.07 s median, 3.64 → 1.62 s p95; first explanation after suggestions 3.80 → 0.004 s median. All five latency targets pass (suggestions p50 ≤1 s/p95 ≤2 s; first explanation p50 ≤1.5 s/p95 ≤3 s; full answer p95 ≤5 s). Live 40-case benchmark: model cost $1.08 (`f76/main.md`) → $0.056 (`f76/full-answer.md`), −95%; fallbacks 13/40 → 2/40, both by-design clarifications; 40/40 pass and all ten scores match main, intent 10/12 (83.3%) both before and after. These are local timings; production timings are in the December 3 rows. Do not compare the 10/12 directly with the October 9/12 (different runs).

HCG metric progression (keep this history; the case study shows only the first and last rows). Client-measured median / p95 in seconds over SSE. Rows from "Nov baseline" on use the same 50 warm requests, live Haiku/Sonnet 5.5, local server with seeded tools and SQLite. Each change was measured against its own control run just before it, so read each row against its control, not the row above. Source: `docs/eval/assistant-latency-2026-11-29.md` at HCG main 34cd867.

| Stage (commit) | Suggestions | First explanation after suggestions | Full answer | Other |
| --- | --- | --- | --- | --- |
| Oct 2 production HTTP/SSE (351a7db) | — | — | recommend-only 10.73 median; route-balanced 7.25 median | Intent 9/12; fallbacks 12/40; different run and conditions from everything below |
| Nov 29 baseline, main (7a95f1f) | 1.44 / 3.64 | 3.80 / 5.83 | 5.03 / 8.63 | 21 of 69 explanation calls were repairs; benchmark cost $1.08, fallbacks 13/40, intent 10/12 |
| Load the model client at start-up | — | — | cold request 13.6 → 10.0 spawn to final | Cold start of every route +2.5 s; warm requests unchanged |
| Stream claims one by one (PR 91) | 1.41 / 2.47 | 1.53 / 3.05 | 4.29 / 6.49 | Repairs 21 → 1; fallbacks 13 → 3 |
| Prompt caching (control: PR 91) | 1.43 / 3.38 → 1.12 / 2.59 | 1.58 / 5.99 → 1.91 / 6.62 | 4.46 / 8.36 → 4.34 / 8.48 | Mixed; met no target; cost $0.97 → $0.87 per run |
| Parallel suggestion lookup (control: serial) | 1.08 / 3.04 → 1.10 / 2.34 | 2.58 / 6.65 → 2.05 / 5.21 | 4.79 / 7.82 → 4.25 / 6.30 | Retrieval node after intent 111 → 5 ms median |
| Validated opening claim before the model call | 1.17 / 1.82 → 1.20 / 1.76 | 2.03 / 6.54 → 0.008 / 0.012 | 4.31 / 7.61 → 4.18 / 8.21 | First-explanation targets met |
| Local parser for explicit next-chord requests | 1.04 / 1.77 → 0.26 / 1.59 | 0.005 / 0.007 → 0.012 / 0.027 | 4.23 / 8.24 → 4.03 / 8.10 | Suggestion targets met; 16 of 30 previews parsed locally |
| Haiku draft, Sonnet repair (5778f49) | 0.26 / 1.59 → 0.26 / 1.79 | 0.012 / 0.027 → 0.007 / 0.021 | 4.03 / 8.10 → 2.38 / 4.20 | All five targets met; benchmark cost $0.056 |
| Integrated release (6d292d3, merged as 34cd867) | 0.072 / 1.624 | 0.004 / 0.007 | 2.268 / 3.988 | All five targets met; 40/40; fallbacks 2/40 (clarifications) |
| Dec 2 production, Sonnet drafting (34cd867; fast explanation off) | 1.048 / 2.116 | 0.009 / 0.026 | 5.091 / 11.967 | Live API + DB, 19 recommend/generate requests; 2 of 5 targets; $0.027 per answer; the test's per-request reservations (~$1.31) used the $2 daily budget and blocked the assistant 07:02–07:29 UTC Dec 3 |
| Dec 3 production, Haiku drafting (same 19 requests) | 1.017 / 2.022 | 0.010 / 0.018 | 2.603 / 5.485 | Faster on 18 of 19; $0.00085 per answer (−97%); 2 of 5 targets (misses by 17 ms, 22 ms, 0.49 s) |
| Dec 3 production, Haiku drafting (38 requests incl. explain/similar/compare) | 1.017 / 1.781 | 0.010 / 0.015 | 2.603 / 4.951 | 4 of 5 targets (suggestion median misses); 0 Sonnet repairs; 7 of 38 answered from evidence with no model call; cold start after idle adds 6–8 s; browser full answer median 2.57 s (8 queries). Source: `docs/eval/assistant-latency-production-2026-12-02.md` at HCG main 0d005e7 |
- README mixes old future-phase text/open gates with newer implemented features. Reconcile against dated evidence before publishing status or performance claims.

Sources:
- https://github.com/siddsan7/HarmonicColorGraph/blob/main/harmonic-color-graph/README.md
- https://github.com/siddsan7/HarmonicColorGraph/blob/main/harmonic-color-graph/backend/app/recommend/scorer.py
- https://github.com/siddsan7/HarmonicColorGraph/blob/main/harmonic-color-graph/docs/eval/ai-production-2026-10-02.md
- https://github.com/siddsan7/HarmonicColorGraph/blob/main/harmonic-color-graph/docs/eval/assistant-latency-2026-11-29.md

Proposed story: making musical recommendations inspectable through domain tools, grounded explanations, and explicit evaluation. Visual candidates: progression graph, recommendation breakdown, cited assistant response.

## ToneScope — native systems and controlled assistant workflow

Repository: https://github.com/siddsan7/ToneScope
Reviewed tree: 3a511fdddf02d0ea094448fd49cb36f5757d953c.

- Windows guitar-effects workbench for selecting, processing, measuring, and comparing audio passages. C++20/JUCE host, generated Faust DSP, embedded React/shadcn UI.
- Streaming WAV rendering, persistent dry capture/recovery, compressor/EQ/drive, aligned comparison, residual inspection, and undo are documented as implemented.
- Optional assistant reads native measurements, renders and compares candidates, and returns revision/hash-bound proposals. Native host owns preview, explicit acceptance, stale-state checks, and undo.
- Default assistant is deterministic offline level adjustment and abstains on unsupported tonal requests. Provider adapter exists but live-provider quality has not been evaluated. Do not describe this as a validated AI tone expert.
- Independent numerical evaluators, adversarial/native tests, and mutation checks are documented. Do not infer human listening quality, hardware latency, accessibility conformance, or public release qualification.
- Development integration, not a qualified public release. Licensing/signing, clean-machine and hardware/human qualification remain open.

Sources:
- https://github.com/siddsan7/ToneScope/blob/main/README.md
- https://github.com/siddsan7/ToneScope/blob/main/services/audio-assistant/README.md
- https://github.com/siddsan7/ToneScope/blob/main/docs/assistant/model-card.md
- https://github.com/siddsan7/ToneScope/blob/main/delivery/brain.md

Proposed story: connecting native audio processing to measurable, reversible assistant actions. Visual candidates: waveform selection, effect chain, before/after measurements, preview/apply/undo.

## truckerpathpm — product engineering and logistics case study

Repository: https://github.com/siddsan7/truckerpathpm
Reviewed tree: 0a4eb4ebd0e2666529958b12229d2c8d05c43e20.

- TruckerPath Dispatcher OS prototype with route planning, dispatch operations, marketplace growth, and a mocked partner lifecycle.
- Next.js/Tailwind/Leaflet. Optional Gemini PM Copilot synthesizes feedback into insights, hypotheses, experiments, metrics, and PRD drafts; deterministic fallback preserves the demo without credentials.
- LoadPilot ranking is deterministic weighted scoring, confirmed in code: profit, rate/mile, deadhead, hours-of-service, parking, broker reliability, return-load and risk signals. Do not call it a trained ML model.
- Reports-to-map-to-driver-assignment workflow reuses one route planner. Growth links onboarding preferences, discovery, saved loads, simulated booking, and proposed experiments.
- Growth uses seeded data; KPI/funnel displays are not measured business impact. Partner integrations are mocked. No implication of employment, client work, endorsement, actual payment integrations, or production adoption follows from repository names.
- README reports earlier build/test/browser validation. These checks were not rerun in this research pass.

Sources:
- https://github.com/siddsan7/truckerpathpm/blob/main/README.md
- https://github.com/siddsan7/truckerpathpm/blob/main/PRODUCT_BRIEF.md
- https://github.com/siddsan7/truckerpathpm/blob/main/lib/growth/scoring.ts
- https://github.com/siddsan7/truckerpathpm/blob/main/app/api/growth-insights/route.ts

Proposed story: turning fragmented logistics signals into explainable decisions and testable product hypotheses. Visual candidates: driver preference changes, ranked-load explanations, dispatch workflow, experiment brief.
