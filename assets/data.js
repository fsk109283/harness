/* HARNESS learning data. Shared by the site and its static HTML build. */
(function (root) {
  "use strict";

  const data = {
  "site": {
    "name": "HARNESS",
    "title": "Advanced AI Learning",
    "edition": "Edition 01 · 2026"
  },
  "modules": [
    {
      "id": "m0",
      "num": "00",
      "stage": "Orientation",
      "title": "The AI systems mindset",
      "blurb": "Before tools, a map. Learn the six layers of an AI product—and the failure mode each one owns.",
      "question": "What separates a demo from a system?",
      "hours": 6,
      "lessons": [
        {
          "id": "m0l1",
          "title": "Map the stack: intent, context, model, control, evidence, operations",
          "note": "See the whole system before optimizing any one layer.",
          "mins": 75
        },
        {
          "id": "m0l2",
          "title": "Choose a track and define your outcome",
          "note": "Write a one-sentence capability goal and a finish line.",
          "mins": 60
        },
        {
          "id": "m0l3",
          "title": "Set up your field kit: repo, notebook, eval log",
          "note": "A minimal workspace for building and recording experiments.",
          "mins": 90
        },
        {
          "id": "m0l4",
          "title": "The harness loop: frame → build → measure → break → explain",
          "note": "Turn learning into a repeatable weekly cadence.",
          "mins": 60
        }
      ],
      "lab": {
        "title": "The one-page capability brief",
        "prompt": "Write a one-page brief for a problem you actually care about. Include ten real test inputs, the behavior you expect, and your definition of “good.”"
      },
      "exit": "You can name the six layers of an AI product and the failure mode each one owns, without reaching for a framework.",
      "sources": [
        {
          "label": "Building Effective Agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents"
        },
        {
          "label": "What We've Learned From a Year of Building with LLMs",
          "url": "https://applied-llms.org/"
        },
        {
          "label": "Your AI Product Needs Evals",
          "url": "https://hamel.dev/blog/posts/evals/"
        }
      ],
      "level": "Foundational",
      "prereq": "No prerequisites. Bring one real workflow you want to improve.",
      "outcomes": [
        "Explain the six layers of an AI product and the failure each one owns.",
        "Turn a vague goal into a capability brief with ten test cases."
      ]
    },
    {
      "id": "m1",
      "num": "01",
      "stage": "Foundations",
      "title": "How language models actually work",
      "blurb": "Tokens, attention, training objectives, scaling, and the inference mechanics behind cost and latency.",
      "question": "What is the model actually doing when it predicts the next token?",
      "hours": 12,
      "lessons": [
        {
          "id": "m1l1",
          "title": "Tokens, embeddings, and the next-token objective",
          "note": "What the model sees, and why tokenization shapes everything downstream.",
          "mins": 90
        },
        {
          "id": "m1l2",
          "title": "Attention and the transformer block",
          "note": "Follow information as it mixes across positions—and why context is a compute budget.",
          "mins": 120
        },
        {
          "id": "m1l3",
          "title": "Training, scaling laws, and capability forecasting",
          "note": "Why loss curves predict behavior, and where scaling stories break down.",
          "mins": 120
        },
        {
          "id": "m1l4",
          "title": "Inference mechanics: KV cache, sampling, quantization",
          "note": "The engineering choices behind latency, cost, temperature, and determinism.",
          "mins": 90
        }
      ],
      "lab": {
        "title": "Loss curve to behavior",
        "prompt": "Implement a tiny bigram or transformer language model, then write a 300-word memo connecting its loss curve to observed behavior."
      },
      "exit": "Explain the transformer forward pass, KV caching, and sampling in plain language, with one cost implication for each.",
      "sources": [
        {
          "label": "Stanford CS336: Language Modeling from Scratch",
          "url": "https://cs336.stanford.edu/"
        },
        {
          "label": "Neural Networks: Zero to Hero",
          "url": "https://karpathy.ai/zero-to-hero.html"
        },
        {
          "label": "The Illustrated Transformer",
          "url": "https://jalammar.github.io/illustrated-transformer/"
        },
        {
          "label": "Attention Is All You Need",
          "url": "https://arxiv.org/abs/1706.03762"
        }
      ],
      "level": "Intermediate",
      "prereq": "Basic Python and probability; module 00 recommended.",
      "outcomes": [
        "Trace tokens, attention, and the next-token objective through a forward pass.",
        "Connect scaling and inference mechanics to capability, latency, and cost."
      ]
    },
    {
      "id": "m2",
      "num": "02",
      "stage": "Context + RAG",
      "title": "Context engineering and retrieval",
      "blurb": "Design the evidence layer: instructions, schemas, retrieval, long-context placement, and memory.",
      "question": "What does the model need to know, and when should it know it?",
      "hours": 12,
      "lessons": [
        {
          "id": "m2l1",
          "title": "Prompting as interface design",
          "note": "Instructions are an API contract, not a magic phrase.",
          "mins": 75
        },
        {
          "id": "m2l2",
          "title": "Structured outputs, schemas, and tool contracts",
          "note": "Constrain the output space before you blame the model.",
          "mins": 90
        },
        {
          "id": "m2l3",
          "title": "Retrieval-augmented generation that actually retrieves",
          "note": "Chunking, embeddings, hybrid search, reranking, and query rewriting.",
          "mins": 120
        },
        {
          "id": "m2l4",
          "title": "Long context, memory, and the lost-in-the-middle problem",
          "note": "What to put in the window, what to retrieve, and what to leave out.",
          "mins": 90
        }
      ],
      "lab": {
        "title": "Measure retrieval before generation",
        "prompt": "Build a retrieval eval over 30 real questions: measure recall@k, answer faithfulness, and citation accuracy before and after one reranker."
      },
      "exit": "Design a retrieval pipeline and explain why each chunking, ranking, and context-assembly choice exists.",
      "sources": [
        {
          "label": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
          "url": "https://arxiv.org/abs/2005.11401"
        },
        {
          "label": "Lost in the Middle: How Language Models Use Long Contexts",
          "url": "https://arxiv.org/abs/2307.03172"
        },
        {
          "label": "Contextual Retrieval",
          "url": "https://www.anthropic.com/news/contextual-retrieval"
        },
        {
          "label": "OpenAI Cookbook",
          "url": "https://cookbook.openai.com/"
        }
      ],
      "level": "Intermediate",
      "prereq": "Module 01 or equivalent familiarity with transformer models.",
      "outcomes": [
        "Design prompts, schemas, and retrieval as explicit interfaces.",
        "Separate retrieval failures from generation failures with a measured pipeline."
      ]
    },
    {
      "id": "m3",
      "num": "03",
      "stage": "Agents",
      "title": "Agentic systems in the real world",
      "blurb": "Loops, tools, state, permissions, and autonomy budgets—without hand-waving the failure modes.",
      "question": "When does a model need to act, and what stops it from acting badly?",
      "hours": 12,
      "lessons": [
        {
          "id": "m3l1",
          "title": "The agent loop: observe, decide, act, verify",
          "note": "Tools turn a model into a system; state makes it reliable.",
          "mins": 75
        },
        {
          "id": "m3l2",
          "title": "Tool design, function calling, and failure recovery",
          "note": "Idempotency, typed schemas, retries, and useful errors.",
          "mins": 120
        },
        {
          "id": "m3l3",
          "title": "Planning, reflection, and ReAct-style decomposition",
          "note": "When explicit plans help, and when they just add latency.",
          "mins": 90
        },
        {
          "id": "m3l4",
          "title": "Multi-agent topologies, sandboxes, and autonomy budgets",
          "note": "Orchestration patterns, permission boundaries, and the cost of autonomy.",
          "mins": 120
        }
      ],
      "lab": {
        "title": "A research agent with a hard step budget",
        "prompt": "Build a single-agent research assistant with three typed tools and a hard step budget. Log every tool call and score ten tasks for completion, cost, and side effects."
      },
      "exit": "Draw the loop of an agent you've built and identify every place it can silently fail.",
      "sources": [
        {
          "label": "ReAct: Synergizing Reasoning and Acting in Language Models",
          "url": "https://arxiv.org/abs/2210.03629"
        },
        {
          "label": "Reflexion: Language Agents with Verbal Reinforcement Learning",
          "url": "https://arxiv.org/abs/2303.11366"
        },
        {
          "label": "Building Effective Agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents"
        },
        {
          "label": "A Practical Guide to Building Agents",
          "url": "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf"
        },
        {
          "label": "Model Context Protocol",
          "url": "https://modelcontextprotocol.io/"
        }
      ],
      "level": "Advanced",
      "prereq": "Working familiarity with model APIs; modules 01–02 recommended.",
      "outcomes": [
        "Design typed tools and a bounded agent loop with observable state.",
        "Map where an agent can silently fail and which boundary prevents it."
      ]
    },
    {
      "id": "m4",
      "num": "04",
      "stage": "Evaluation",
      "title": "Evals as an engineering discipline",
      "blurb": "Turn product claims into test suites: rubrics, judges, failure taxonomies, and regression gates.",
      "question": "How do you know it works—before and after every change?",
      "hours": 10,
      "lessons": [
        {
          "id": "m4l1",
          "title": "Write evals before you write prompts",
          "note": "Turn a product claim into a measurable test suite.",
          "mins": 90
        },
        {
          "id": "m4l2",
          "title": "Rubrics, pairwise judging, and LLM-as-judge",
          "note": "Where judges are useful, where they drift, and how to calibrate them.",
          "mins": 120
        },
        {
          "id": "m4l3",
          "title": "Failure taxonomies, error analysis, and slices",
          "note": "Aggregate scores hide the failures that matter; slice by input type.",
          "mins": 90
        },
        {
          "id": "m4l4",
          "title": "Online evals, regression gates, and drift",
          "note": "Close the loop between production traces and your eval set.",
          "mins": 90
        }
      ],
      "lab": {
        "title": "A 50-case scorecard",
        "prompt": "Take an existing prompt or RAG app and build a 50-case eval set. Tag failures by layer and record a baseline scorecard with cost and latency."
      },
      "exit": "Defend your ship/no-ship decision with a scorecard, a failure taxonomy, and a regression threshold.",
      "sources": [
        {
          "label": "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
          "url": "https://arxiv.org/abs/2306.05685"
        },
        {
          "label": "Your AI Product Needs Evals",
          "url": "https://hamel.dev/blog/posts/evals/"
        },
        {
          "label": "Ragas",
          "url": "https://docs.ragas.io/"
        },
        {
          "label": "OpenAI Evals",
          "url": "https://github.com/openai/evals"
        }
      ],
      "level": "Advanced",
      "prereq": "A prompt, RAG, or agent flow you can run on real inputs.",
      "outcomes": [
        "Build a sliceable eval set with calibrated rubrics and judges.",
        "Turn production traces into regression gates you can defend."
      ]
    },
    {
      "id": "m5",
      "num": "05",
      "stage": "Safety",
      "title": "Safety, security, and control",
      "blurb": "Threat modeling, prompt injection, guardrails, human oversight, and the ideas behind alignment.",
      "question": "What can go wrong, who is adversarial, and where are your real trust boundaries?",
      "hours": 9,
      "lessons": [
        {
          "id": "m5l1",
          "title": "Threat modeling AI systems",
          "note": "Assets, actors, trust boundaries, and the new attack surface.",
          "mins": 75
        },
        {
          "id": "m5l2",
          "title": "Prompt injection, data exfiltration, and tool abuse",
          "note": "Indirect injection, confused deputies, and why guardrails are not boundaries.",
          "mins": 120
        },
        {
          "id": "m5l3",
          "title": "Human oversight and guardrail design",
          "note": "Escalation, approvals, logging, and designing for graceful refusal.",
          "mins": 90
        },
        {
          "id": "m5l4",
          "title": "Alignment methods: RLHF, DPO, and constitutional approaches",
          "note": "What these methods optimize, and what they still leave unsolved.",
          "mins": 90
        }
      ],
      "lab": {
        "title": "Red-team your own design",
        "prompt": "Write five adversarial inputs for your capstone idea, rate the impact, and specify a concrete mitigation for each."
      },
      "exit": "Produce a threat model that names the assets, attack paths, and mitigations for one deployed AI workflow.",
      "sources": [
        {
          "label": "OWASP Top 10 for LLM Applications",
          "url": "https://genai.owasp.org/llm-top-10/"
        },
        {
          "label": "Constitutional AI: Harmlessness from AI Feedback",
          "url": "https://arxiv.org/abs/2212.08073"
        },
        {
          "label": "NIST AI Risk Management Framework",
          "url": "https://www.nist.gov/itl/ai-risk-management-framework"
        },
        {
          "label": "Simon Willison on prompt injection",
          "url": "https://simonwillison.net/tags/prompt-injection/"
        }
      ],
      "level": "Advanced",
      "prereq": "A system design to attack; modules 03–04 recommended.",
      "outcomes": [
        "Threat-model assets, trust boundaries, tool permissions, and abuse paths.",
        "Choose guardrails, oversight, and alignment methods for the actual risk."
      ]
    },
    {
      "id": "m6",
      "num": "06",
      "stage": "Adaptation",
      "title": "Fine-tuning, distillation, and reasoning",
      "blurb": "Choose the cheapest intervention that moves the metric—and know what each method actually changes.",
      "question": "Should you prompt, retrieve, fine-tune, distill, or let the model think longer?",
      "hours": 11,
      "lessons": [
        {
          "id": "m6l1",
          "title": "Prompt, RAG, or fine-tune? A decision framework",
          "note": "Choose the cheapest intervention that moves the metric.",
          "mins": 75
        },
        {
          "id": "m6l2",
          "title": "Data curation and synthetic data with judgment",
          "note": "Quality, diversity, licensing, and the feedback loops that poison datasets.",
          "mins": 120
        },
        {
          "id": "m6l3",
          "title": "PEFT, LoRA, and preference optimization",
          "note": "What fine-tuning changes, what it doesn't, and how to evaluate it.",
          "mins": 120
        },
        {
          "id": "m6l4",
          "title": "Reasoning models, test-time compute, and distillation",
          "note": "Deliberate inference, verifier loops, and cheap models with expensive habits.",
          "mins": 90
        }
      ],
      "lab": {
        "title": "A narrow fine-tune, measured honestly",
        "prompt": "Fine-tune a small open model with LoRA on 500 curated examples for a narrow task. Compare it against a strong prompted baseline on cost, latency, and quality."
      },
      "exit": "Justify a customization plan with evidence from evals, not enthusiasm for a technique.",
      "sources": [
        {
          "label": "LoRA: Low-Rank Adaptation of Large Language Models",
          "url": "https://arxiv.org/abs/2106.09685"
        },
        {
          "label": "Direct Preference Optimization",
          "url": "https://arxiv.org/abs/2305.18290"
        },
        {
          "label": "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
          "url": "https://arxiv.org/abs/2501.12948"
        },
        {
          "label": "Hugging Face PEFT",
          "url": "https://huggingface.co/docs/peft/index"
        }
      ],
      "level": "Advanced",
      "prereq": "An eval baseline plus access to a small open model or fine-tuning API.",
      "outcomes": [
        "Choose among prompting, retrieval, fine-tuning, and test-time compute with evidence.",
        "Curate data and compare a narrow fine-tune against a strong baseline."
      ]
    },
    {
      "id": "m7",
      "num": "07",
      "stage": "Production",
      "title": "Shipping AI systems that hold up",
      "blurb": "Cost, latency, observability, fallbacks, governance—the unglamorous work that makes a system dependable.",
      "question": "What happens on the worst day, under real traffic, with real consequences?",
      "hours": 12,
      "lessons": [
        {
          "id": "m7l1",
          "title": "Cost, latency, and caching architectures",
          "note": "Model routing, batching, prompt caching, and where the milliseconds go.",
          "mins": 90
        },
        {
          "id": "m7l2",
          "title": "Observability: traces, spans, and feedback capture",
          "note": "Instrument the loop from user intent to final output.",
          "mins": 90
        },
        {
          "id": "m7l3",
          "title": "Reliability, fallbacks, and graceful degradation",
          "note": "Timeouts, retries, circuit breakers, and degraded-but-useful experiences.",
          "mins": 120
        },
        {
          "id": "m7l4",
          "title": "Governance, privacy, and the EU AI Act",
          "note": "Data boundaries, model cards, auditability, and regulatory posture.",
          "mins": 90
        }
      ],
      "lab": {
        "title": "Operational readiness review",
        "prompt": "Instrument your capstone with traces and dashboards, then run a load and failure test. Document the three worst ways it can fail under real traffic."
      },
      "exit": "Write an operational readiness review for an AI feature: SLOs, dashboards, rollback, and cost ceilings.",
      "sources": [
        {
          "label": "AI Engineering: Building Applications with Foundation Models",
          "url": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/"
        },
        {
          "label": "vLLM Documentation",
          "url": "https://docs.vllm.ai/"
        },
        {
          "label": "OpenTelemetry GenAI Semantic Conventions",
          "url": "https://opentelemetry.io/docs/specs/semconv/gen-ai/"
        },
        {
          "label": "EU AI Act: Regulatory Framework",
          "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
        }
      ],
      "level": "Advanced",
      "prereq": "A prototype ready to instrument; module 04 strongly recommended.",
      "outcomes": [
        "Set cost, latency, reliability, and observability targets for an AI feature.",
        "Write an operational readiness review with rollback and cost ceilings."
      ]
    },
    {
      "id": "m8",
      "num": "08",
      "stage": "Capstone",
      "title": "The portfolio-grade build",
      "blurb": "Scope a narrow problem, freeze the eval suite, build a vertical slice, attack it, and write the memo.",
      "question": "Can you take a claim from a blank page to evidence a skeptical engineer would respect?",
      "hours": 12,
      "lessons": [
        {
          "id": "m8l1",
          "title": "Scope a problem worth solving",
          "note": "Pick a narrow user, a repeated workflow, and a measurable pain.",
          "mins": 60
        },
        {
          "id": "m8l2",
          "title": "Design the eval suite and baseline first",
          "note": "Freeze the target before you fall in love with the build.",
          "mins": 120
        },
        {
          "id": "m8l3",
          "title": "Build, attack, and iterate the system",
          "note": "One vertical slice, measured against the baseline, hardened with red-team findings.",
          "mins": 180
        },
        {
          "id": "m8l4",
          "title": "Write the technical memo and demo",
          "note": "Claim, evidence, tradeoffs, and what you would do next.",
          "mins": 120
        }
      ],
      "lab": {
        "title": "Ship the capstone",
        "prompt": "Ship a working AI system, a five-minute demo, an eval report, and a technical memo with limitations and next bets."
      },
      "exit": "A working artifact, an eval scorecard, and a memo that a skeptical engineer would respect.",
      "sources": [
        {
          "label": "Designing Machine Learning Systems",
          "url": "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/"
        },
        {
          "label": "What We've Learned From a Year of Building with LLMs",
          "url": "https://applied-llms.org/"
        },
        {
          "label": "Your AI Product Needs Evals",
          "url": "https://hamel.dev/blog/posts/evals/"
        },
        {
          "label": "Building Effective Agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents"
        }
      ],
      "level": "Advanced",
      "prereq": "Modules 00–04 and at least one of 05–07.",
      "outcomes": [
        "Scope and ship a narrow AI system with a defensible eval suite.",
        "Write a technical memo that a skeptical engineer would respect."
      ]
    }
  ],
  "resources": [
    {
      "type": "Course",
      "title": "Neural Networks: Zero to Hero",
      "source": "Andrej Karpathy",
      "time": "12h",
      "desc": "Build a GPT from scratch, then make it fast. The clearest bridge from transformer theory to working code.",
      "tags": [
        "Foundations",
        "LLM internals"
      ],
      "url": "https://karpathy.ai/zero-to-hero.html",
      "id": "res-1"
    },
    {
      "type": "Course",
      "title": "Stanford CS336: Language Modeling from Scratch",
      "source": "Stanford",
      "time": "30h",
      "desc": "A rigorous, code-first course on building language models end to end—tokenizers, kernels, scaling, and inference.",
      "tags": [
        "Foundations",
        "Systems"
      ],
      "url": "https://cs336.stanford.edu/",
      "id": "res-2"
    },
    {
      "type": "Course",
      "title": "Stanford CS224N: NLP with Deep Learning",
      "source": "Stanford",
      "time": "40h",
      "desc": "The modern NLP canon: attention, transformers, retrieval, and the ideas that led to today's models.",
      "tags": [
        "NLP",
        "Deep learning"
      ],
      "url": "https://web.stanford.edu/class/cs224n/",
      "id": "res-3"
    },
    {
      "type": "Course",
      "title": "Hugging Face LLM Course",
      "source": "Hugging Face",
      "time": "20h",
      "desc": "Hands-on transformers, fine-tuning, and agent basics in runnable notebooks.",
      "tags": [
        "Transformers",
        "Hands-on"
      ],
      "url": "https://huggingface.co/learn/llm-course",
      "id": "res-4"
    },
    {
      "type": "Paper",
      "title": "Attention Is All You Need",
      "source": "Vaswani et al. · 2017",
      "time": "50m",
      "desc": "The transformer paper. Read it once for the architecture, again for the design bets.",
      "tags": [
        "Architecture",
        "Foundations"
      ],
      "url": "https://arxiv.org/abs/1706.03762",
      "id": "res-5"
    },
    {
      "type": "Paper",
      "title": "Scaling Laws for Neural Language Models",
      "source": "Kaplan et al. · 2020",
      "time": "45m",
      "desc": "Why capability trends are predictable—and what that implies for planning compute.",
      "tags": [
        "Scaling",
        "Training"
      ],
      "url": "https://arxiv.org/abs/2001.08361",
      "id": "res-6"
    },
    {
      "type": "Paper",
      "title": "Training Compute-Optimal Large Language Models",
      "source": "Hoffmann et al. · 2022",
      "time": "60m",
      "desc": "The compute-optimal result: most models were badly under-trained. Read for the method as much as the finding.",
      "tags": [
        "Scaling",
        "Training"
      ],
      "url": "https://arxiv.org/abs/2203.15556",
      "id": "res-7"
    },
    {
      "type": "Paper",
      "title": "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      "source": "Lewis et al. · 2020",
      "time": "50m",
      "desc": "The original retrieval-augmented generation formulation: parametric plus non-parametric memory.",
      "tags": [
        "RAG",
        "Retrieval"
      ],
      "url": "https://arxiv.org/abs/2005.11401",
      "id": "res-8"
    },
    {
      "type": "Paper",
      "title": "Lost in the Middle: How Language Models Use Long Contexts",
      "source": "Liu et al. · 2023",
      "time": "40m",
      "desc": "Why stuffing more context can make answers worse, and where to place the evidence that matters.",
      "tags": [
        "Long context",
        "RAG"
      ],
      "url": "https://arxiv.org/abs/2307.03172",
      "id": "res-9"
    },
    {
      "type": "Paper",
      "title": "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection",
      "source": "Asai et al. · 2023",
      "time": "50m",
      "desc": "A model that learns when to retrieve, and critiques its own generations against retrieved evidence.",
      "tags": [
        "RAG",
        "Reasoning"
      ],
      "url": "https://arxiv.org/abs/2310.11511",
      "id": "res-10"
    },
    {
      "type": "Paper",
      "title": "ReAct: Synergizing Reasoning and Acting in Language Models",
      "source": "Yao et al. · 2022",
      "time": "40m",
      "desc": "The reasoning-and-acting pattern underneath most tool-using agents.",
      "tags": [
        "Agents",
        "Tool use"
      ],
      "url": "https://arxiv.org/abs/2210.03629",
      "id": "res-11"
    },
    {
      "type": "Paper",
      "title": "Reflexion: Language Agents with Verbal Reinforcement Learning",
      "source": "Shinn et al. · 2023",
      "time": "45m",
      "desc": "How verbal self-feedback improves agents over repeated attempts without updating weights.",
      "tags": [
        "Agents",
        "Reflection"
      ],
      "url": "https://arxiv.org/abs/2303.11366",
      "id": "res-12"
    },
    {
      "type": "Paper",
      "title": "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
      "source": "Zheng et al. · 2023",
      "time": "50m",
      "desc": "The strengths, biases, and agreement rates of using strong models as judges.",
      "tags": [
        "Evals",
        "Judging"
      ],
      "url": "https://arxiv.org/abs/2306.05685",
      "id": "res-13"
    },
    {
      "type": "Paper",
      "title": "LoRA: Low-Rank Adaptation of Large Language Models",
      "source": "Hu et al. · 2021",
      "time": "40m",
      "desc": "The low-rank adapter method that made cheap fine-tuning the default.",
      "tags": [
        "Fine-tuning",
        "PEFT"
      ],
      "url": "https://arxiv.org/abs/2106.09685",
      "id": "res-14"
    },
    {
      "type": "Paper",
      "title": "Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
      "source": "Rafailov et al. · 2023",
      "time": "55m",
      "desc": "Preference tuning without a separate reward model—and what that changes.",
      "tags": [
        "Fine-tuning",
        "Preferences"
      ],
      "url": "https://arxiv.org/abs/2305.18290",
      "id": "res-15"
    },
    {
      "type": "Paper",
      "title": "Constitutional AI: Harmlessness from AI Feedback",
      "source": "Bai et al. · 2022",
      "time": "50m",
      "desc": "RLAIF and the idea of a written constitution for model behavior.",
      "tags": [
        "Alignment",
        "Safety"
      ],
      "url": "https://arxiv.org/abs/2212.08073",
      "id": "res-16"
    },
    {
      "type": "Paper",
      "title": "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning",
      "source": "DeepSeek-AI · 2025",
      "time": "65m",
      "desc": "How reasoning can be incentivized with reinforcement learning and distilled into smaller models.",
      "tags": [
        "Reasoning",
        "RL"
      ],
      "url": "https://arxiv.org/abs/2501.12948",
      "id": "res-17"
    },
    {
      "type": "Book",
      "title": "Build a Large Language Model (From Scratch)",
      "source": "Sebastian Raschka",
      "time": "15h",
      "desc": "Implement, train, and fine-tune a GPT-style model, one chapter at a time.",
      "tags": [
        "Foundations",
        "Hands-on"
      ],
      "url": "https://www.manning.com/books/build-a-large-language-model-from-scratch",
      "id": "res-18"
    },
    {
      "type": "Book",
      "title": "AI Engineering: Building Applications with Foundation Models",
      "source": "Chip Huyen",
      "time": "14h",
      "desc": "A systems view of building applications on foundation models—from evaluation to operations.",
      "tags": [
        "Systems",
        "Production"
      ],
      "url": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
      "id": "res-19"
    },
    {
      "type": "Book",
      "title": "Designing Machine Learning Systems",
      "source": "Chip Huyen",
      "time": "18h",
      "desc": "Reliable ML systems from data to deployment—still essential in the LLM era.",
      "tags": [
        "Systems",
        "Reliability"
      ],
      "url": "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/",
      "id": "res-20"
    },
    {
      "type": "Book",
      "title": "The Alignment Problem",
      "source": "Brian Christian",
      "time": "12h",
      "desc": "The people and ideas behind making models behave as intended.",
      "tags": [
        "Alignment",
        "History"
      ],
      "url": "https://brianchristian.org/the-alignment-problem/",
      "id": "res-21"
    },
    {
      "type": "Guide",
      "title": "Building Effective Agents",
      "source": "Anthropic",
      "time": "20m",
      "desc": "Workflows, agents, and the patterns that earn their complexity.",
      "tags": [
        "Agents",
        "Patterns"
      ],
      "url": "https://www.anthropic.com/engineering/building-effective-agents",
      "id": "res-22"
    },
    {
      "type": "Guide",
      "title": "A Practical Guide to Building Agents",
      "source": "OpenAI",
      "time": "35m",
      "desc": "A concise product-and-engineering playbook for designing agent systems.",
      "tags": [
        "Agents",
        "Product"
      ],
      "url": "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf",
      "id": "res-23"
    },
    {
      "type": "Guide",
      "title": "Contextual Retrieval",
      "source": "Anthropic",
      "time": "12m",
      "desc": "Prepend chunk-level context before embedding; a strong, practical baseline for RAG quality.",
      "tags": [
        "RAG",
        "Retrieval"
      ],
      "url": "https://www.anthropic.com/news/contextual-retrieval",
      "id": "res-24"
    },
    {
      "type": "Guide",
      "title": "Your AI Product Needs Evals",
      "source": "Hamel Husain",
      "time": "25m",
      "desc": "A practical operating manual for eval-driven development.",
      "tags": [
        "Evals",
        "Process"
      ],
      "url": "https://hamel.dev/blog/posts/evals/",
      "id": "res-25"
    },
    {
      "type": "Guide",
      "title": "What We've Learned From a Year of Building with LLMs",
      "source": "Applied LLMs",
      "time": "30m",
      "desc": "Hard-won lessons on prompting, retrieval, evals, and shipping from a year of building.",
      "tags": [
        "Production",
        "Lessons"
      ],
      "url": "https://applied-llms.org/",
      "id": "res-26"
    },
    {
      "type": "Guide",
      "title": "OWASP Top 10 for LLM Applications",
      "source": "OWASP",
      "time": "30m",
      "desc": "The canonical list of LLM application risks, with examples and mitigations.",
      "tags": [
        "Security",
        "Risk"
      ],
      "url": "https://genai.owasp.org/llm-top-10/",
      "id": "res-27"
    },
    {
      "type": "Tool",
      "title": "OpenAI Cookbook",
      "source": "OpenAI",
      "time": "updates",
      "desc": "Copy-ready patterns for evals, structured outputs, tools, and more.",
      "tags": [
        "Recipes",
        "Developer"
      ],
      "url": "https://cookbook.openai.com/",
      "id": "res-28"
    },
    {
      "type": "Tool",
      "title": "Ragas",
      "source": "Exploding Gradients",
      "time": "docs",
      "desc": "An open-source toolkit for evaluating retrieval-augmented generation pipelines.",
      "tags": [
        "Evals",
        "RAG"
      ],
      "url": "https://docs.ragas.io/",
      "id": "res-29"
    },
    {
      "type": "Tool",
      "title": "Hugging Face PEFT",
      "source": "Hugging Face",
      "time": "docs",
      "desc": "Parameter-efficient fine-tuning methods, reference implementations, and integration guides.",
      "tags": [
        "Fine-tuning",
        "PEFT"
      ],
      "url": "https://huggingface.co/docs/peft/index",
      "id": "res-30"
    },
    {
      "type": "Course",
      "title": "Practical Deep Learning for Coders",
      "source": "fast.ai",
      "time": "30h",
      "desc": "A top-down path through modern deep learning, from training loops to deployment.",
      "tags": [
        "Deep learning",
        "Hands-on"
      ],
      "url": "https://course.fast.ai/",
      "id": "res-31"
    },
    {
      "type": "Paper",
      "title": "Training language models to follow instructions with human feedback",
      "source": "Ouyang et al. · 2022",
      "time": "55m",
      "desc": "The InstructGPT paper: how RLHF turns a raw model into an instruction-following assistant.",
      "tags": [
        "RLHF",
        "Alignment"
      ],
      "url": "https://arxiv.org/abs/2203.02155",
      "id": "res-32"
    },
    {
      "type": "Paper",
      "title": "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models",
      "source": "Wei et al. · 2022",
      "time": "40m",
      "desc": "Why intermediate reasoning steps unlock multi-step tasks—and where the evidence is weaker than the hype.",
      "tags": [
        "Reasoning",
        "Prompting"
      ],
      "url": "https://arxiv.org/abs/2201.11903",
      "id": "res-33"
    },
    {
      "type": "Paper",
      "title": "Let’s Verify Step by Step",
      "source": "Lightman et al. · 2023",
      "time": "50m",
      "desc": "Process supervision versus outcome supervision for reasoning, with a clear look at verifier tradeoffs.",
      "tags": [
        "Reasoning",
        "Evals"
      ],
      "url": "https://arxiv.org/abs/2305.20050",
      "id": "res-34"
    },
    {
      "type": "Paper",
      "title": "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
      "source": "Dao et al. · 2022",
      "time": "55m",
      "desc": "The IO-aware kernel work that changed the cost profile of long-context attention.",
      "tags": [
        "Inference",
        "Systems"
      ],
      "url": "https://arxiv.org/abs/2205.14135",
      "id": "res-35"
    },
    {
      "type": "Book",
      "title": "Reinforcement Learning: An Introduction",
      "source": "Sutton & Barto",
      "time": "free online",
      "desc": "The canonical text for the RL foundations behind RLHF and learning from feedback.",
      "tags": [
        "RL",
        "Foundations"
      ],
      "url": "http://incompleteideas.net/book/the-book-2nd.html",
      "id": "res-36"
    },
    {
      "type": "Book",
      "title": "Deep Learning",
      "source": "Goodfellow, Bengio & Courville",
      "time": "free online",
      "desc": "The deep learning reference: optimization, regularization, sequence models, and the math beneath.",
      "tags": [
        "Deep learning",
        "Foundations"
      ],
      "url": "https://www.deeplearningbook.org/",
      "id": "res-37"
    },
    {
      "type": "Guide",
      "title": "NIST AI Risk Management Framework",
      "source": "NIST",
      "time": "framework",
      "desc": "A practical framework for governing risk: map, measure, manage, and govern.",
      "tags": [
        "Governance",
        "Risk"
      ],
      "url": "https://www.nist.gov/itl/ai-risk-management-framework",
      "id": "res-38"
    },
    {
      "type": "Tool",
      "title": "OpenAI Evals",
      "source": "OpenAI",
      "time": "repo",
      "desc": "An open-source framework for writing and running evals, with a registry of examples.",
      "tags": [
        "Evals",
        "Open source"
      ],
      "url": "https://github.com/openai/evals",
      "id": "res-39"
    },
    {
      "type": "Tool",
      "title": "vLLM Documentation",
      "source": "vLLM Project",
      "time": "docs",
      "desc": "High-throughput serving, PagedAttention, quantization, and deployment guides for open models.",
      "tags": [
        "Inference",
        "Serving"
      ],
      "url": "https://docs.vllm.ai/",
      "id": "res-40"
    }
  ],
  "tracks": {
    "engineer": {
      "name": "AI Engineer",
      "kicker": "BUILD · 01",
      "desc": "Make language models behave like dependable software: context, tools, agents, evals, and operations.",
      "core": [
        "m0",
        "m1",
        "m2",
        "m3",
        "m4",
        "m6",
        "m7",
        "m8"
      ],
      "outcome": "Ship a dependable LLM-powered system and defend it with an eval scorecard."
    },
    "researcher": {
      "name": "Applied Researcher",
      "kicker": "PROBE · 02",
      "desc": "Go beneath the API: training objectives, scaling, reasoning, adaptation, and rigorous evaluation.",
      "core": [
        "m0",
        "m1",
        "m2",
        "m4",
        "m5",
        "m6",
        "m8"
      ],
      "outcome": "Read, reproduce, and extend the methods behind modern language models."
    },
    "product": {
      "name": "AI Product Lead",
      "kicker": "STEER · 03",
      "desc": "Turn capability into a defensible bet: context design, agents, evals, safety, and operating cadence.",
      "core": [
        "m0",
        "m2",
        "m3",
        "m4",
        "m5",
        "m7",
        "m8"
      ],
      "outcome": "Turn model capability into a defensible product bet—with evidence, not vibes."
    }
  },
  "method": [
    {
      "num": "01",
      "label": "Frame",
      "sub": "Define the capability",
      "time": "1–2 hrs",
      "title": "Define the capability before you chase the tool.",
      "desc": "Turn a vague goal into a testable behavior. If you cannot describe what “good” looks like, you are not ready to pick a model.",
      "actions": [
        "Write a one-sentence capability spec.",
        "Collect ten real inputs, including the awkward ones.",
        "Name the failure you cannot tolerate."
      ],
      "artifact": "Capability brief + 10-case eval set"
    },
    {
      "num": "02",
      "label": "Build",
      "sub": "Make the smallest loop",
      "time": "2–4 hrs",
      "title": "Make the smallest complete loop.",
      "desc": "A vertical slice teaches more than a perfect architecture. Get from input to evaluated output before adding surface area.",
      "actions": [
        "Pick the simplest model and context that could work.",
        "Build one end-to-end path with real inputs.",
        "Log the prompt, context, output, cost, and latency."
      ],
      "artifact": "Working vertical slice + trace"
    },
    {
      "num": "03",
      "label": "Measure",
      "sub": "Turn taste into signals",
      "time": "2–3 hrs",
      "title": "Convert taste into signals.",
      "desc": "A hunch is a hypothesis. An eval is a measurement. Separate retrieval failures from generation failures before changing either.",
      "actions": [
        "Run the eval set and record the baseline.",
        "Tag failures by layer and by input type.",
        "Track cost and latency beside quality."
      ],
      "artifact": "Failure taxonomy + baseline scorecard"
    },
    {
      "num": "04",
      "label": "Break",
      "sub": "Attack your own system",
      "time": "1–3 hrs",
      "title": "Attack your own system.",
      "desc": "The happy path is a demo. Reliability lives at the edges: hostile inputs, missing evidence, shifted data, and tools that misbehave.",
      "actions": [
        "Write five adversarial or out-of-distribution inputs.",
        "Try to exfiltrate data through a tool or retrieved document.",
        "Test timeouts, partial failures, and cost spikes."
      ],
      "artifact": "Threat model + prioritized fixes"
    },
    {
      "num": "05",
      "label": "Explain",
      "sub": "Write the memo",
      "time": "1–2 hrs",
      "title": "Write the memo you would want to read.",
      "desc": "If you cannot explain the claim, the evidence, and the tradeoff, you do not understand the system yet. Teaching is the final test.",
      "actions": [
        "State the claim in one paragraph.",
        "Show the strongest evidence and the worst failure.",
        "Name the tradeoff you accepted and what you would test next."
      ],
      "artifact": "Technical memo + reusable artifact"
    }
  ]
};

  if (typeof module !== "undefined" && module.exports) module.exports = data;
  root.HARNESS_DATA = data;
})(typeof window !== "undefined" ? window : globalThis);
