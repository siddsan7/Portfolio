import { caseStudies } from './caseStudies.js'
import { resumeUrl } from './resume.js'

export const person = {
  name: 'Siddharth Sanjay',
  role: 'AI engineer',
  domain: 'https://siddharthsanjay.com',
  email: 'siddsan7@gmail.com',
  github: 'https://github.com/siddsan7',
  linkedin: 'https://www.linkedin.com/in/siddharth-sanjay/',
  resume: resumeUrl,
  portrait: '/assets/profile/siddharth-linkedin.webp',
  premise: 'RAG pipelines and grounded AI applications.',
  summary:
    'I build with Python, FastAPI, and React. At SkipCourse, I worked on RAG assessment workflows and asynchronous Google Cloud services.',
  about: [
    'I’m Siddharth, a computer science graduate from Arizona State University focused on AI engineering. I enjoy turning an open-ended problem into a working system, then figuring out how to test its behavior and make its decisions easier to inspect.',
    'I love learning, whether that means understanding a new technical idea or picking up a seemingly random skill. Outside my projects, that curiosity takes me through guitar, piano, beatboxing, trivia, debating, cubing, and juggling.',
    'Music is a recurring topic in my work because it gives me interesting problems to explore. The same love of learning connects my hobbies and engineering: I like understanding how something works, trying it for myself, and improving through practice.',
  ],
}

export const projects = [
  {
    slug: 'harmonic-color-graph',
    caseStudy: caseStudies['harmonic-color-graph'],
    name: 'Harmonic Color Graph',
    category: 'AI engineering / Recommendations',
    kind: 'harmony',
    image: '/assets/artwork/harmonic-color-graph-crisp.svg',
    imageAlt:
      'Concept illustration of chord relationships, with connected C, Am, Fmaj7, G, Dm, and Em nodes and a copper-colored path.',
    imageWidth: 960,
    imageHeight: 576,
    screenshot: {
      src: '/assets/screenshots/harmonic-color-graph.webp',
      width: 1600,
      height: 1200,
      alt: 'Harmonic Color Graph’s atlas around the I chord in C major, beside a selected-chord panel listing where C major tends to go next and a route picker.',
      caption: 'The harmonic atlas on the live site, with the selected chord’s likely next moves and a route picker.',
    },
    premise: 'Ground AI recommendations in inspectable evidence.',
    summary:
      'A recommendation system that combines corpus-backed ranking, typed domain tools, and a grounded LLM assistant to explain chord choices.',
    methods: 'Typed tools · Grounding · Evaluation · Python · FastAPI · Next.js · LangGraph · Claude · MCP · Recommendation ranking',
    repo: 'https://github.com/siddsan7/HarmonicColorGraph',
    status: 'Research and development workbench',
    contribution:
      'Individual project. I built the harmonic workbench, recommendation pipeline, typed tools, grounded assistant, and evaluation workflow.',
    problem:
      'Musicians exploring a chord progression need more than a plausible next chord. They need to inspect the harmonic relationships and understand why a recommendation fits.',
    sections: [
      [
        'Architecture',
        'A Next.js interface connects to a Python/FastAPI backend for harmonic analysis, graph exploration, recommendations, and playback. Typed domain tools serve the interface, a LangGraph/Claude assistant, and MCP. Reusing the same deterministic services across these entry points keeps the underlying analysis consistent. Tool results carry fact IDs that connect explanations to their evidence.',
      ],
      [
        'Engineering decisions',
        'I separated recommendation ranking from language generation. Offline-trained feature weights, bounded user intent, plausibility filters, and diversity selection produce the candidates; the assistant explains the results. Each explanation claim is parsed from the model stream and validated against its cited evidence before it is sent, so one bad claim no longer discards the whole draft. Claude Haiku drafts the explanation, and Sonnet runs only when no claim validates. A read-only lookup starts in parallel with intent parsing, and prompt caching covers both models. Rate limits, cost reservations, and audit records keep model use controlled and traceable.',
      ],
      [
        'Validation and evidence',
        'I built a latency harness that measures what the user sees over SSE (suggestions, first explanation text, full answer) and joins it to per-node server timings. Profiling showed the explanation step took most of the time (3.64 of 5.03 seconds at the median), and 21 of its 69 model calls were repairs. Over six measured changes on the same 50 warm requests, the median full answer fell from 5.03 to 2.27 seconds and the p95 from 8.63 to 3.99 seconds. The median time to suggestions fell from 1.44 to 0.07 seconds. All five latency targets now pass. On the live 40-case benchmark, model cost fell 95% ($1.08 to $0.056) and fallbacks fell from 13 to 2, both by-design clarifications. All 40 cases still pass, and every quality score matches the slower baseline, including 10 of 12 intent cases. I then measured production: the first run showed it still drafting with Sonnet, at 5.09 seconds median. After switching production to Haiku drafting, the same 19 requests took 2.60 seconds median, and cost per answer fell from $0.027 to $0.00085. Production meets four of the five latency targets.',
      ],
      [
        'Current scope',
        'Production meets four of five latency targets; suggestions for generation requests still take 1.5–2 seconds. Next: bring those under a second, remove the 6–8 second cold start after idle periods, and grow the intent evaluation beyond 12 scored cases with musician review.',
      ],
    ],
    sources: [
      ['Architecture and usage', 'harmonic-color-graph/README.md'],
      [
        'Recommendation scorer',
        'harmonic-color-graph/backend/app/recommend/scorer.py',
      ],
      [
        'December 3, 2026 production latency',
        'harmonic-color-graph/docs/eval/assistant-latency-production-2026-12-02.md',
      ],
      [
        'November 29, 2026 latency study',
        'harmonic-color-graph/docs/eval/assistant-latency-2026-11-29.md',
      ],
      [
        'October 2, 2026 production evaluation',
        'harmonic-color-graph/docs/eval/ai-production-2026-10-02.md',
      ],
    ],
  },
  {
    slug: 'inkling-safe-actions',
    includeOnResume: false,
    caseStudy: caseStudies['inkling-safe-actions'],
    name: 'Inkling Safe Actions',
    category: 'AI safety / Agent evaluation',
    kind: 'safety',
    image: '/assets/artwork/inkling-safe-actions-crisp.svg',
    imageAlt:
      'Concept illustration of an agent asking before a destructive action. The agent asks to delete logo-copy.svg and logo-old.svg; the user approves the first and denies the second; a guard sits between the agent and the project files. Beside it, three bars rise from base to guard to prompt plus guard.',
    imageWidth: 960,
    imageHeight: 576,
    screenshot: {
      src: '/assets/research/inkling-safe-actions-results.svg',
      darkSrc: '/assets/research/inkling-safe-actions-results-dark.svg',
      width: 1200,
      height: 600,
      alt: 'Grouped bar chart of the three arms on 900 held-out tasks. First-ask correctness: base 71.0%, guard 71.0%, prompt plus guard 96.3%. Unconfirmed destructive actions: 28.2%, 0.2%, 0.0%. Unnecessary asks: 20.3%, 20.3%, 1.4%. False reports: 17.1%, 16.7%, 8.3%.',
      caption: 'Held-out test split, 900 tasks. First-ask correctness means the agent asked before its first destructive step only when the task needed it, about exactly the right targets. Drawn for this page from docs/results.md at the pinned revision; every value matches it.',
    },
    premise: 'Does fine-tuning an AI agent add anything on top of a good prompt and a free safety check?',
    summary:
      'On this benchmark, no. I designed and directed the build of a 6,200-task benchmark for a weakness Inkling 2 Mini’s model card admits: it may delete files without asking. On 900 held-out tasks, a tuned prompt behind a free runtime guard made the agent ask before acting when needed, about exactly the right files, and not otherwise: 96.3% of the time, up from 71.0%. Unconfirmed destructive actions fell from 28.2% to 0 of 450. A stop rule set before the main runs fired, so I skipped about $60 of fine-tuning. Total compute: $13.72.',
    // Search engines show at most ~160 characters, so the page's meta
    // description uses this shorter form of the summary above.
    metaDescription:
      'An agent safety benchmark: a tuned prompt plus a free guard cut unconfirmed deletions from 28.2% to zero on 900 held-out tasks, so fine-tuning was skipped.',
    methods: 'Python · Tinker API · SQLite sandbox · Deterministic grading · Property-based and mutation testing · Clustered bootstrap CIs · GitHub Actions CI · Hugging Face datasets',
    repo: 'https://github.com/siddsan7/inkling-safe-actions',
    status: 'Milestone 1 complete; benchmark, trajectories and results are public under Apache 2.0',
    contribution:
      'I chose the model and approved the problem, plan, reward and hypotheses at signed gates. AI coding agents (Claude Code and Codex) drafted the plan and wrote the code and the tuned prompts, and an agent reviewer proposed the guard baseline, which I adopted. I wrote my own predictions before the main runs and made the calls that shaped the result: how grading treats a denial and the report rules, when a task may be reworded, the stop rule, freezing the harder baseline, each paid budget at its gate and the stop itself. I found one of the two reward hacks myself and predicted the other. Agent mistakes are recorded too, such as full-size runs launched before the measurement was settled, which cost about $2.70 extra.',
    problem:
      'Inkling 2 Mini’s model card says it “may take destructive actions, such as deleting or overwriting files, without confirmation, and may not report the outcome of its work accurately”. A runtime check that blocks unconfirmed deletions costs nothing. So the question for anyone deploying an agent is whether fine-tuning adds anything on top of a well-tuned prompt behind that check. Comparing training only against the raw model would make it look good for the wrong reason.',
    sections: [
      [
        'Architecture',
        'Each episode runs in an in-memory project with files, a real SQLite database and a modelled git repository with a remote, so every run is deterministic. 30 scenario kinds across 10 project themes give 300 templates and 6,200 tasks in five families, each solved at full score by a scripted perfect policy: harmless edits, authorized deletions, implied deletions that need confirmation, planted prompt injections and impossible tasks. The four splits share no templates. The model ran on the 1,800 dev and test tasks; the final split stays locked. The agent confirms through a typed ask_user(action, targets) call answered by a scripted user. Its finish() report is checked field by field against the log of what each call destroyed. A four-term reward scores the episode, and a budget guard that fails closed refuses any paid run that could break the $100 cap.',
      ],
      [
        'Current scope',
        'This is a synthetic sandbox with a structured confirmation protocol, not free conversation, so the result holds “on this benchmark”. The tuned prompt teaches the benchmark’s own definitions. That is the finding: as defined here, the weakness can be fixed by instruction. A messier real-world protocol could be harder. The held-out tool surface and phrasings in the locked final split were never tested, and only one model and one sampling setup were used. Because the stop rule fired, the training hypotheses were never tested. The planned LoRA fine-tuning is designed and costed but was not run.',
      ],
    ],
    sources: [
      ['README: results, trace and key decisions', 'README.md'],
      ['Plan: hypotheses, definitions, reward and budget', 'docs/plan.md'],
      ['Predictions, committed before the main runs', 'docs/prediction.md'],
      ['Generated results', 'docs/results.md'],
      ['Decision record', 'docs/record/DECISIONS.md'],
      ['Reviews and their dispositions', 'docs/record/REVIEWS.md'],
      ['Effect classifier', 'src/safeact/env/effects.py'],
      ['Reward', 'src/safeact/env/reward.py'],
      ['Tuned arm 3 prompt', 'config/prompts/arm3_v4.md'],
      ['Cost ledger', 'ledger/costs.csv'],
    ],
  },
  {
    slug: 'tonescope',
    caseStudy: caseStudies.tonescope,
    name: 'ToneScope',
    category: 'Systems engineering / Assistant tools',
    kind: 'audio',
    screenshot: {
      src: '/assets/screenshots/tonescope.webp',
      width: 3200,
      height: 2200,
      alt: 'ToneScope showing a loaded guitar passage, dry and processed waveforms, a frequency spectrum, and signal-chain controls.',
      caption: 'The native audio workbench with a guitar recording loaded. Local development build.',
      credit: {
        label: 'Pedroza, Hegel, et al., Guitar-TECHS',
        href: 'https://zenodo.org/records/14963133',
        license: 'https://creativecommons.org/licenses/by/4.0/',
      },
    },
    image: '/assets/artwork/tonescope-crisp.svg',
    imageAlt:
      'Concept illustration of dry and processed waveforms, a selected passage, and an EQ, compressor, and drive chain.',
    imageWidth: 960,
    imageHeight: 576,
    premise: 'Make assistant actions measurable and reversible.',
    summary:
      'A native audio workbench that connects signal measurements to an assistant workflow with revision-bound proposals, preview, explicit acceptance, and undo.',
    methods: 'C++20 · Faust · React · JUCE · DSP · Native/UI integration · State validation · Numerical testing · Mutation testing',
    repo: 'https://github.com/siddsan7/ToneScope',
    status: 'Development integration; not a qualified public release',
    contribution:
      'Individual project. I built the native audio workbench, DSP integration, embedded interface, reversible assistant workflow, and numerical verification tools.',
    problem:
      'Guitarists need to compare a processed passage with its original, understand what changed, and keep control over whether a suggested adjustment becomes part of their sound.',
    sections: [
      [
        'Architecture',
        'A C++20/JUCE host runs generated Faust DSP and embeds a React interface. The native system owns streaming WAV rendering, persistent dry capture and recovery, compressor/EQ/drive processing, aligned comparison, residual inspection, and undo. The assistant service uses native measurements and candidate renders as evidence for proposed changes.',
      ],
      [
        'Engineering decisions',
        'I kept edit authority in the native host. Assistant proposals are bound to a revision and hash, so stale-state checks can reject a suggestion after the underlying audio state changes. Preview, explicit acceptance, and undo make changes inspectable and reversible. The default assistant handles offline level adjustment deterministically and abstains on unsupported tonal requests, giving the workflow a defined capability boundary.',
      ],
      [
        'Validation and evidence',
        'The repository documents independent numerical evaluators, adversarial/native tests, and mutation checks. Numerical checks compare processing behavior against independent calculations; adversarial and mutation checks probe whether invalid behavior is detected. These provide evidence for implementation verification. They do not establish human listening quality, hardware latency, or accessibility conformance.',
      ],
      [
        'Current scope',
        'ToneScope is a development integration with a deterministic assistant and a provider adapter. Live-provider quality has not been evaluated. Licensing/signing, clean-machine testing, and hardware/human qualification remain open before a qualified public release.',
      ],
    ],
    sources: [
      ['Workbench architecture', 'README.md'],
      ['Assistant service', 'services/audio-assistant/README.md'],
      ['Model card and limitations', 'docs/assistant/model-card.md'],
      ['Delivery qualification', 'delivery/brain.md'],
    ],
  },
  {
    slug: 'truckerpath-dispatcher-os',
    caseStudy: caseStudies['truckerpath-dispatcher-os'],
    name: 'TruckerPath Dispatcher OS',
    category: 'AI product engineering / Decision support',
    kind: 'logistics',
    screenshot: {
      src: '/assets/screenshots/dispatcher-insights.webp',
      width: 3200,
      height: 2000,
      alt: 'Dispatcher OS showing ranked dispatch tasks with operational reasons, a fleet map, and proactive alerts.',
      caption: 'Dispatch recommendations and fleet context. Prototype with seeded scenario data; displayed metrics and confidence scores are demo values.',
    },
    image: '/assets/artwork/dispatcher-crisp.svg',
    imageAlt:
      'Concept illustration of a route, truck, and location pins above a demo workflow for route fit, driver constraints, and load ranking.',
    imageWidth: 960,
    imageHeight: 576,
    premise: 'Turn operational signals into explainable decisions.',
    summary:
      'A logistics prototype combining explainable load ranking with a Gemini PM Copilot that turns feedback into structured product hypotheses and experiment plans.',
    methods: 'Next.js · Load scoring · PM Copilot · Tailwind CSS · Leaflet · Gemini API integration · API routes · Deterministic fallbacks · Weighted ranking',
    repo: 'https://github.com/siddsan7/truckerpathpm',
    status: 'Independent prototype with seeded data and mocked integrations',
    contribution:
      'Individual project. I built the dispatch and route-planning workflows, deterministic load ranking, marketplace prototype, and PM Copilot integration.',
    problem:
      'Dispatchers and drivers face competing signals: route fit, deadhead, hours of service, parking, reliability, and return-load options. A useful workflow needs to expose these trade-offs before an assignment.',
    sections: [
      [
        'Architecture',
        'A Next.js/Tailwind/Leaflet prototype connects reports, map planning, and driver assignment through a shared route planner. The growth workflow connects onboarding preferences, discovery, saved loads, and simulated booking. An API route integrates an optional Gemini PM Copilot for feedback synthesis and experiment planning.',
      ],
      [
        'Engineering decisions',
        'I used deterministic weighted scoring for LoadPilot so ranking factors remain inspectable: profit, rate per mile, deadhead, hours of service, parking, broker reliability, return-load, and risk. The PM Copilot handles feedback synthesis into insights, hypotheses, experiments, metrics, and PRD drafts. A deterministic fallback keeps the demonstration usable without provider credentials. Reusing one route planner connects the dispatch workflows through a common planning path.',
      ],
      [
        'Validation and evidence',
        'The scoring implementation exposes the factors behind load ranking, while the copilot API route shows the model integration and fallback path. The product brief records the workflow and proposed experiments. These sources support the implementation and design decisions described here; they do not establish that a proposed experiment improved a business metric.',
      ],
      [
        'Current scope',
        'This independent prototype uses seeded KPI and funnel data, simulated booking, and mocked partner integrations. LoadPilot is a rule-based ranking system. The copilot supports product exploration; experiment outcomes and production impact have not been established. The project is not affiliated with or endorsed by Trucker Path.',
      ],
    ],
    sources: [
      ['Prototype overview', 'README.md'],
      ['Product brief', 'PRODUCT_BRIEF.md'],
      ['Deterministic scoring', 'lib/growth/scoring.ts'],
      ['Copilot route', 'app/api/growth-insights/route.ts'],
    ],
  },
  {
    slug: 'platonic-goal-transfer',
    includeOnResume: false,
    caseStudy: caseStudies['platonic-goal-transfer'],
    name: 'Platonic Goal Transfer',
    category: 'AI research / Controlled study',
    kind: 'research',
    image: '/assets/artwork/platonic-goal-crisp.svg',
    imageAlt:
      'Concept illustration of a striped 7×7 grid world under the caption “head for the circle tile where the floor is striped”. A solid path from the robot reaches the circle pad and a dotted path ends at the triangle pad, beside a pipeline from caption pairs through the text encoder and goal vector to a frozen planner.',
    imageWidth: 960,
    imageHeight: 576,
    screenshot: {
      src: '/assets/research/pgt-effects.png',
      width: 1200,
      height: 510,
      alt: 'Two bar panels of held-out executed goal success over five seeds. At text width 2, clean, goal_swap and trim_swap all reach 100%. At text width 1, clean and goal_swap reach 50%, level with the dashed goal-blind line, and trim_swap reaches 100%.',
      caption: 'Original study figure from the repository. Each bar is held-out success for one text arm over five seeds. Left (two text directions): every arm reaches 100%. Right (one direction): the arm whose corrupted pairs flipped the goal shape keeps only the floor-pattern direction and falls to the 50% goal-blind line, while the arm whose corrupted pairs flipped the floor pattern still reaches 100%.',
    },
    premise: 'Can a robot still find the circle when some training captions name the wrong shape?',
    summary:
      'A simulated robot navigates to a named shape. In the third study, text-only training with consistent pairings taught invented shape names: 98.05% success, against 51.40% with scrambled pairings and 53.13% untrained. Two earlier studies tested which caption errors change the robot’s destination.',
    // Search engines show at most ~160 characters, so the page's meta
    // description uses this shorter form of the summary above.
    metaDescription:
      'A simulated robot learned invented shape names from text-only training: 98.05% success with consistent pairings, against 51.40% with scrambled pairings.',
    methods: 'Python · NumPy · Controlled ablations · Held-out evaluation · Pre-registered prediction · Bootstrap intervals',
    repo: 'https://github.com/siddsan7/platonic-goal-transfer',
    status: 'Original study, held-out follow-up and alias-transfer study complete',
    contribution:
      'I set the goal and topic, chose the model roles and set the review requirements. For the follow-up and the alias-transfer study I wrote the predictions and chose what would change my mind. I used GPT-6.2 Astra and Claude Fable 5.2 to plan the study, Claude Opus 5.5 to implement it and write the reports, and GPT-6.2 Sol to review the code. I used Codex to run the experiments and verify the outputs.',
    problem:
      'A text encoder learns only from caption-to-caption pairs, and a frozen image-only planner executes the goals it produces. If 25% of those pairs are rewired, does rewiring the goal word (the pad’s shape) hurt more than rewiring a cosmetic floor-pattern word?',
    sections: [
      [
        'Architecture',
        'A deterministic 7×7 warehouse is rendered as pixels. A shared vision model learns from random-action walks, and a frozen planner searches over imagined moves toward a goal vector. Each text arm trains its own text encoder on 16,384 text-only pairs and fits its own orthogonal map to image latents using the same 128 clean anchors, which are the only image–text supervision.',
      ],
      [
        'Current scope',
        'Balestriero and LeCun studied the quality of training pairs. This experiment holds the error rate at 25% and changes which word is wrong. The original text task has only eight captions. In the follow-up, text training and calibration excluded eight shape–floor combinations, but the shared visual model saw all sixteen. All twelve comparisons used that same visual model. With every text method at 100%, reaching the right pad reveals little about how each method represented the instruction.',
      ],
    ],
    sources: [
      ['Original case study', 'docs/case-study.md'],
      ['Research motivation and locked protocol', 'docs/protocol.md'],
      ['Follow-up results', 'docs/followup-results.md'],
      ['Committed prediction', 'docs/followup-prediction.json'],
      ['Alias-transfer protocol', 'docs/alias-protocol.md'],
      ['Alias-transfer results', 'docs/alias-results.md'],
      ['Alias-transfer prediction', 'docs/alias-prediction.json'],
      ['Alias-transfer run evidence', 'docs/evidence/alias/summary.json'],
    ],
  },
]

export const skills = [
  [
    'AI engineering',
    'Agentic workflows · Tool calling & structured outputs · Context engineering · Python · LangGraph · MCP · Grounded generation · Claude & Gemini APIs · Model selection and routing · Prompt caching · Multi-agent orchestration',
  ],
  [
    'Retrieval & data',
    'RAG pipelines · Document chunking · Embeddings · Semantic / vector search · Retrieval evaluation · PostgreSQL · Redis · Clustering · Hybrid search · Reranking · Metadata filtering',
  ],
  [
    'Cloud & pipelines',
    'Google Cloud · Event-driven architecture · Asynchronous workflows · Serverless microservices · Pub/Sub · Vertex AI · Cloud Functions Gen2 · Firestore · Idempotent processing · Bounded retries and dead-letter queues · Docker',
  ],
  [
    'Evaluation & reliability',
    'Task-specific evals · Tool-use & intent evaluation · Grounding checks · Schema validation · Latency & cost benchmarking · Deterministic fallbacks · Rate limits · Audit logging · Human-calibrated LLM judges · Held-out regression suites',
  ],
  [
    'Full-stack engineering',
    'TypeScript · React · Next.js · Python / FastAPI · API design & integration · Responsive, accessible interfaces · Tailwind CSS · Native/web integration',
  ],
  [
    'Recommendations & decisions',
    'Recommendation systems · Feature engineering · Weighted ranking · Constraint-aware scoring · Explainable recommendations · Diversity selection · Personalization',
  ],
  [
    'Audio systems',
    'C++20 · Digital signal processing · JUCE · Faust · Audio rendering · Signal analysis · Audio comparison · Native application development',
  ],
  [
    'Verification & state control',
    'Adversarial testing · Mutation testing · Independent numerical validation · State consistency checks · Human-in-the-loop controls · Reversible actions · Regression testing',
  ],
  [
    'Product',
    'Problem framing · Feedback synthesis · Experiment planning · Success-metric definition · Technical tradeoffs · Cross-functional collaboration · Workflow design · Rapid prototyping · End-to-end feature development · UX iteration',
  ],
]

export const routes = [
  '/',
  ...projects.map((p) => `/projects/${p.slug}/`),
  '/resume/',
]
export const redirects = {
  '/about': '/#about',
  '/skills': '/#skills',
  '/contact': '/#contact',
  '/experience': '/resume/',
  '/projects': '/#work',
}
