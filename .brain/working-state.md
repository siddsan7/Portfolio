# Working state

## Research case study

The fourth homepage project links to `/projects/platonic-goal-transfer/`. The research repository holds the experiment, evidence and original prediction. The portfolio quotes the prediction and pins its sources. Keep the résumé selection separate from the homepage. For an empirical update, verify the research commit and denominators before updating the case study.


Updated: 2026-10-20.

Current task: owner explicitly authorizes PR, review, merge, production deploy and live verification of the pending résumé copy changes on `codex/portfolio-mentoring-update`. University College lead-role bullets use the latest exact owner text: led webpage creation/redesign/maintenance serving5,000+users; mentored interns in Drupal/web development (no intern count); outreach/stakeholder collaboration for1000+students. These numbers are owner supplied. Preserve May2026 end dates. Removed explanatory résumé footer and original Drive-source link, including unused `person.resumeSource`. Homepage/HTML résumé/PDF share the changes; refreshed PDF/captures. Prior local lint/build/218static/fullbrowser/PDF checks passed;47facts/seven links/two pages. Fresh release gates and independent review precede merge/deployment. Keep all18 unrelated legacy files unchanged and excluded from commits.

## Active objective and boundary

Hiring refresh complete. Owner authorized review/merge, then production deployment and live verification. PR#4 squash-merged into main as `a185b7c0a16b7c945624e372ad7e3594fca1fea2`; exact merged commit deployed through the existing Vercel Git connection as `dpl_4FHoWMprv9bxAPD3ZZcACmHhZ1yW` (READY). Primary domain: https://siddharthsanjay.com. No DNS/protection settings changed. Local branch remains `codex/portfolio-hiring-refresh`; unrelated dirty files are preserved.

## Owner preferences

AI engineering is the primary focus; music is a recurring problem domain. No availability/job-search language. Featured order: HCG, ToneScope, Dispatcher. All three are individual projects; owner waived project dates. Keep Skills link-free and retain supported existing technologies. About includes learning/hobbies and the owner's LinkedIn portrait. Use authentic product screenshots on case studies and sharp concepts on homepage panels. Do not invent impact or seniority.

## Implementation and evidence

Active site is `src/redesign`, statically rendered with an optional hydrated navigation island. Experience from the supplied résumé appears before projects. `caseStudies.js` owns pinned evidence, architecture flows, decision stories and guided walkthroughs. `calculator.js` progressively enhances one explicitly illustrative Dispatcher formula; core content, native links/details and source example work without JavaScript. Details in architecture.md and docs/hiring-refresh.md.

HCG card and case study (PR #22, 2026-12-02) lead with the November 29 latency study, pinned to HCG main 34cd867: full answer 5.03 → 2.27 s median, model cost −95%, fallbacks 13/40 → 2/40, 40/40 benchmark cases pass. These are local timings with live models; the October 2 production recommendation median (10.73 s) stays on the page as the production caveat. Figures and limits: project-research.md. HCG remediation happens in the HCG repo, not here; no paid evals were run from this repo.

ToneScope commit1c32a38 reports authored deterministic development tasks15/24→24/24 and compression16/16 versus unchanged1/16. Model records were blocked; no live-model claim. Actual isolated native capture observes Output0→+2→0dB and exact full-control restoration. Authentic screenshot source/conditions are in docs/visuals/tonescope-walkthrough-capture.md. No paid model/hardware playback claim.

Dispatcher commit0a4eb4e implements eight-factor deterministic ranking, seven authored scoring tests and seeded$1455 source example. Booking is simulated. Optional Gemini PM Copilot is separate; fallback checks cover JSON/required fields, not full semantic validation. Calculator demonstrates one cost assumption rather than the full ranking.

## Review and checks

Fresh hiring reviewer would interview for early-career applied AI; no blocking copy finding. Frontend reviewer inspected source/fresh captures and found no material blocker; separate browser launch failed in sandbox, so its interaction verification is not independent. Evidence reviewer checked all17 distinct source paths and metrics at immutable commits. Findings addressed: actual calculation scope, narrow provider-validation wording, visible input ranges/precision, field errors/reset, mobile table-scroll hint, current verification narrative, and separate capture provenance citation.

Main checks: lint/build;218 static assertions; preview noindex/production restore;25 route-width layouts; all5 routes at200% text/320px; native details/fullsize captures; calculator source/change/error/range/precision/reset/Enter; keyboard/history/reduced-motion/no-JS;12 axe scans with zero violations; two-page PDF46 text items/seven links. Final LCP and clean-tree results belong in docs/verification/report.md and docs/hiring-refresh.md after completion.

A browser regression caught reset timing: reset event default action occurs after listeners/microtasks. Deferred update must run after native reset; test waits for the validation state as well as the output (output resets natively first). No weakened checks.

## Preservation and release

Eighteen unrelated legacy files are preserved byte-for-byte against ignored output/hiring-refresh-baseline/legacy-hashes.json. Do not stage legacy index.html, App/components/pages/profile changes, scripts/check-resume-links.js, public/favicon.svg or earlier untracked summary components. Related prior authorized photo/copy/visual work belongs in this PR.

Existing production was released separately at main81889fee on siddharthsanjay.com (apex/www TLS and redirects verified previously). Those live checks do not verify this change. Git-triggered deployment remains disabled. After owner review/merge and separate release authority, check live statuses/metadata/headers/assets, redirects and field behavior.

Owner confirmed May 2026 as the ASU role end date on October 20; homepage and résumé share the corrected date. Remaining evidence gaps: SkipCourse ownership/approved measured outcomes/deployment scope; concrete ASU mentoring example; production responsibility/leadership for higher seniority; Search Console and field performance; human screen-reader checks. Do not fabricate them.

## Next action

PR#4 merged and deployed under explicit owner authorization. Public live verification passed five routes,25 responsive cases, all five routes200%text/320px, keyboard/history/reduced-motion/no-JS, walkthrough/calculator error/reset flows,12 axe scans with zero violations,16 exact asset hashes (including current PDF),15redirects,2real404s,6noindex archives,robots/sitemap/metadata and corrected May2026dates. No page errors. Vercel READY/aliasError:null. All18 legacy hashes unchanged. Local ignored evidence and scope: `.build/live-evidence/report.md` and accompanying JSON/screenshots. Dependency findings remain documented; packages unchanged. Human screen-reader and field performance remain follow-up. Next action requires a new owner request. Git-triggered deployment stays disabled.
