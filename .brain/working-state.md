# Working state

Updated: 2026-12-03.

## Current state

Live site: https://siddharthsanjay.com, served by Vercel project `portfolio` (prj_6QQc5ljAi2ch3bYqLbWxSZR1CkIw, team siddsan7s-projects). Production runs the latest `main`, deployed on owner request; the deployment ID and SHA are in Vercel's production list. Git-triggered deployment stays disabled in `vercel.json`: after a merge, production updates only when the owner asks for a deploy (create a deployment from `main` at the merged SHA, then check the live pages).

Recent merged PRs: #22 HCG card and case study lead with the local latency study; #23 HCG progression in these notes; #24 new HCG screenshot and live-atlas link (another session); #25 evidence tables stack on phones and → draws as a real arrow; #26 Hugging Face button in the case study header (another session); the HCG production-metrics PR (this one) makes production the lead evidence.

No task is in progress. Next action requires a new owner request.

## Owner preferences

AI engineering is the primary focus; music is a recurring problem domain. Write for recruiters and AI engineers: lead each card with the most telling measured result, and keep the conditions honest on the case study. No availability/job-search language. Featured order: Harmonic Color Graph, Inkling Safe Actions, ToneScope, Dispatcher, Platonic Goal Transfer. HCG, ToneScope and Dispatcher are individual projects; Inkling and Platonic Goal Transfer credit AI agents for implementation under the owner's direction (see each case study's `role`). Owner waived project dates. Keep Skills link-free and retain supported existing technologies. About includes learning/hobbies and the owner's LinkedIn portrait. Use authentic product screenshots on case studies and sharp concepts on homepage panels. Do not invent impact or seniority. Never push to main; small PRs, squash-merged only when the owner says so.

## Implementation and evidence

Active site is `src/redesign`, statically rendered with an optional hydrated navigation island. Experience from the supplied résumé appears before projects. Homepage cards show `caseStudies.js` `status` and `result`; `caseStudies.js` also owns pinned evidence (`revision`), architecture flows, decision stories and walkthroughs. Of `content.js` `sections`, only Architecture and Current scope render on the case study page. Details in architecture.md and docs/hiring-refresh.md.

HCG (pinned to HCG main 0d005e7): card reads "In production: full answer 2.6 s median (was 5.1 s), cost per answer −97%; 40/40 benchmark cases pass." Evidence table leads with production (same 19 requests, Sonnet → Haiku drafting: 5.09 → 2.60 s median, 11.97 → 5.49 s p95; $0.027 → $0.00085 per answer; 4 of 5 targets over 38 requests), then the local study (5.03 → 2.27 s), first explanation, fallbacks and benchmark quality. Current scope names the remaining gaps: generation suggestions at 1.5–2 s, a 6–8 s cold start after idle, and a 12-case intent sample. Full figures, limits and the step-by-step progression from October to production: project-research.md. HCG work happens in the HCG repo; no paid evals are run from this repo.

Inkling Safe Actions (pinned 88d3b92): 5,398 of 5,398 episodes re-grade identically offline; 2 reward hacks closed before training; $13.72 of a $100 compute cap; stopped before fine-tuning by a pre-set rule. Hugging Face dataset button added in #21.

ToneScope commit 1c32a38 reports authored deterministic development tasks 15/24 → 24/24 and compression 16/16 versus unchanged 1/16. Model records were blocked; no live-model claim. Actual isolated native capture observes Output 0 → +2 → 0 dB and exact full-control restoration. Screenshot source/conditions: docs/visuals/tonescope-walkthrough-capture.md. No paid model/hardware playback claim.

Dispatcher commit 0a4eb4e implements eight-factor deterministic ranking, seven authored scoring tests and a seeded $1455 source example. Booking is simulated. Optional Gemini PM Copilot is separate; fallback checks cover JSON/required fields, not full semantic validation. Calculator demonstrates one cost assumption rather than the full ranking.

Platonic Goal Transfer (pinned 498759d) links to `/projects/platonic-goal-transfer/`: three completed toy-scale studies; the research repo holds the experiment, evidence and original prediction, which the portfolio quotes. Verify the research commit and denominators before any empirical update.

## Checks

Required before merge: `npm run lint`, `npm run build`, `npm run test:static` (327 assertions as of PR #22). For copy changes, also look at the rendered card and case study in light and dark mode. Headless Chrome cannot capture below about 500 px wide (it crops every page), so phone layout needs a real browser or device emulation.

Earlier full verification (October hiring refresh, PR #4): 25 route-width layouts, 200% text/320 px, keyboard/history/reduced-motion/no-JS, 12 axe scans with zero violations, two-page résumé PDF. Those results predate the Inkling, Platonic Goal Transfer and HCG-latency changes and were not rerun for them.

## Preservation

The main checkout at `C:/Users/sidds/OneDrive/Documents/GitHub/Portfolio` sits on `first-person-and-brand-buttons` (already merged as #18) with uncommitted owner changes (index.html, App/Hero/FeaturedProjects/Footer/Layout/Navbar, scripts/check-resume-links.js, .brain/working-state.md). Do not stage, stash or discard them; work in a separate worktree from `origin/main`. Legacy files are tracked against ignored output/hiring-refresh-baseline/legacy-hashes.json.

Remaining evidence gaps: HCG production latency and a larger intent evaluation; SkipCourse ownership/approved measured outcomes/deployment scope; concrete ASU mentoring example; Search Console and field performance; human screen-reader checks. Do not fabricate them.
