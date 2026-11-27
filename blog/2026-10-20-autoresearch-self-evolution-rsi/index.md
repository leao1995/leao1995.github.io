---
date: 2026-10-20
cite_key: li2026rsi
title: "Autoresearch, Self-Evolution, and RSI: What Improves, Who Improves It, and How You Would Know"
description: Three terms that are often used interchangeably, separated by what gets better, what stays fixed, and the experiment that tells them apart.
tags: [autoresearch, self-improvement, agents]
math: true
references:
  - key: aide
    authors: Jiang et al.
    title: "AIDE: AI-Driven Exploration in the Space of Code"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2502.13138
  - key: aiscientist
    authors: Lu et al.
    title: "The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2408.06292
  - key: alphaevolve
    authors: Novikov et al.
    title: "AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2506.13131
  - key: reflexion
    authors: Shinn et al.
    title: "Reflexion: Language Agents with Verbal Reinforcement Learning"
    venue: NeurIPS 2023
    url: https://arxiv.org/abs/2303.11366
  - key: rzero
    authors: Huang et al.
    title: "R-Zero: Self-Evolving Reasoning LLM from Zero Data"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2508.05004
  - key: wang2026
    authors: Wang et al.
    title: "Rethinking the Evaluation of Harness Evolution for Agents"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2607.12227
  - key: stop
    authors: Zelikman et al.
    title: "Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation"
    venue: COLM 2024
    url: https://arxiv.org/abs/2310.02304
  - key: godel
    authors: Yin et al.
    title: "Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement"
    venue: ACL 2025
    url: https://arxiv.org/abs/2410.04444
  - key: sica
    authors: Robeyns et al.
    title: "A Self-Improving Coding Agent"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2504.15228
  - key: dgm
    authors: Zhang et al.
    title: "Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2505.22954
  - key: burtsev2026
    authors: Burtsev
    title: "Recursive Criticality of AI Self-Improvement"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.00137
---

Over the past year, "autoresearch", "self-evolving agents", and "recursive self-improvement" (RSI) have spread through paper titles, product launches, and talks. In practice, the three words are often swapped for one another, and the same system can be called all three in different places. The distinction matters because each term makes a different claim, and each claim needs a different experiment to back it.

In this post, I separate the terms by asking three questions of any system. First, what object gets better? Second, which part of the system does the improving, and does that part itself change? Third, which experiment would distinguish this claim from the weaker claim below it?

## The short version

| Term | What improves | What stays fixed | The test |
|---|---|---|---|
| **Autoresearch** | An external artifact: code, a model, a dataset, a method | The agent | Held-out gain over a simpler searcher with the same budget |
| **Self-evolving agent** | The agent's own harness or weights | The improvement procedure | Gain on unseen tasks over a frozen agent given the same test-time budget |
| **Recursive self-improvement** | The agent, including its improvement procedure | Nothing essential | The improvement *rate* rises across generations |

Read as a chain, **autoresearch is the capability, self-evolution is that capability pointed at oneself, and RSI is self-evolution whose returns increase.**

## Autoresearch: improving something else

An autoresearch system takes an artifact, a measurable objective, and a budget. It then runs the loop *hypothesis → implementation → controlled experiment → evidence-gated update* on its own, and returns an improved artifact together with reproducible evidence. AIDE {% include cite.html key="aide" %} searches a tree of candidate solutions for ML engineering tasks, The AI Scientist {% include cite.html key="aiscientist" %} runs the full arc from idea to written paper, and AlphaEvolve {% include cite.html key="alphaevolve" %} evolves programs for algorithmic and scientific problems.

The defining property is that **the agent leaves the run unchanged**. If you start it tomorrow on a new task, it begins exactly where it began today.

The natural control is a simpler searcher with the same budget, such as best-of-$$N$$ sampling from the same model or a reference agent. Without it, a reported gain may only reflect that the system was allowed many attempts. In addition, the gain has to hold on an evaluation the agent never used to score its own candidates, because an agent that selects on the same data it is judged on will overfit its evaluator.

## Self-evolving agents: improving oneself with a fixed procedure

A self-evolving agent rewrites its own persistent state from its own experience, so that it does better on *future* tasks. That state comes in two kinds. The first is the **harness**: memory, skills, prompts, tools, and workflow, i.e. everything around the weights that shapes behavior. The second is the **weights** themselves. Reflexion {% include cite.html key="reflexion" %} is the classic harness example: after each attempt, the agent writes a verbal reflection into memory and reads it on the next attempt. R-Zero {% include cite.html key="rzero" %} is a weight example: a challenger and a solver initialized from one base model co-evolve, with the challenger generating a curriculum that the solver trains on, and no external data.

What both share is that **the improvement procedure stays fixed**. Reflexion's reflection prompt, R-Zero's training recipe, and any accept/reject gate are the same at the end of the run as at the start, even when the agent itself executes them. However much Reflexion's memory grows, the way it produces new memories never changes.

The test therefore has two parts. On *unseen* tasks, the evolved agent must beat a frozen copy of the starting agent that is given the same test-time budget to spend on search. Moreover, the advantage should grow as experience accumulates. The first control is the one most often missing, and it bites: a recent re-evaluation found that, once compute is matched, automatic harness evolution failed to beat plain test-time scaling on Terminal-Bench and generalized poorly to held-out tasks, although it did give real gains on long-horizon games {% include cite.html key="wang2026" %}.

## Recursive self-improvement: improving the improver

RSI is self-evolution in which the thing being improved *includes the improvement process itself*, so that gains compound. Generation $$t+1$$ is better at producing generation $$t+2$$ than generation $$t$$ was at producing $$t+1$$.

To make this precise, let $$S_t$$ be the system at generation $$t$$, and let $$S_{t+1}$$ be the system it produces by improving itself. Let $$I(S_t)$$ measure how good $$S_t$$ is as an improver: the gain it achieves per unit of budget on a *fixed reference target*. A later section explains why the target is fixed rather than the system itself. The loop is recursive when

$$
I(S_{t+1}) > I(S_t) \quad \text{for several consecutive generations } t.
$$

A loop with $$I(S_{t+1}) \le I(S_t)$$ is still self-improvement, but with diminishing returns.

### The second-derivative test

This definition turns RSI into a statement about a **second derivative**. A single step that makes the system better, even a large one, shows that the system can improve itself. It says nothing about whether the system is getting better *at improving*. That claim requires a curve of performance against generation, together with its slope. Diminishing returns give a concave curve, whereas RSI predicts a curve that bends upward for at least several generations.

By this standard, several well-known systems meet the structural precondition for RSI without yet demonstrating it. STOP {% include cite.html key="stop" %}, Gödel Agent {% include cite.html key="godel" %}, the Self-Improving Coding Agent {% include cite.html key="sica" %}, and the Darwin Gödel Machine {% include cite.html key="dgm" %} all let the improver rewrite its own code, so the procedure that produces the next version is itself open to change. Similarly, AlphaEvolve found a faster kernel for the training of the Gemini models that power it, which is autoresearch pointed back at its own stack. These results show that a recursive loop can be built. Whether its returns rise is a separate measurement, and it requires tracking the improvement rate per generation.

### Harder targets hide better improvers

One subtlety explains why $$I$$ is measured on a fixed target. As a system gets better, improving it further usually gets harder, so the gain each generation achieves *on itself* can fall even while the improver is genuinely getting stronger. Burtsev's analysis of recursive criticality makes this explicit: whether improvements compound depends on the balance between feedback strength and rising research difficulty. As a result, fast progress can occur without self-amplification, and self-amplification can begin before progress looks fast {% include cite.html key="burtsev2026" %}. In practice, it therefore helps to report two numbers per generation: the gain on itself, and $$I$$, the gain on the fixed reference target. The second number isolates the quality of the improver from the difficulty of the target.

### Levels

The thing that improves the improver can sit at different depths:

- **L1, harness RSI.** The agent rewrites the scaffold that rewrites it. This is where STOP, Gödel Agent, and the Darwin Gödel Machine operate.
- **L2, weight RSI.** The agent trains the model that will become its own successor.
- **L3, full-stack RSI.** The agent also improves the infrastructure and evaluation it runs on.

To my knowledge, no one has yet shown a sustained L2 or L3 loop with a measured, rising improvement rate.

## A checklist for reading claims

When a paper says **autoresearch**:
- Is there a simpler searcher (best-of-$$N$$ or a reference agent) given the same budget?
- Is the gain measured on data the agent never used to score its own candidates?
- Is the total budget reported in tokens, GPU-hours, and wall-clock time?

When a paper says **self-evolving**:
- Is the evaluation on tasks the agent did not evolve on?
- Is there a frozen agent with the same test-time budget?
- Does the advantage grow with accumulated experience?

When a paper says **recursive**:
- Does the improvement procedure itself change between generations?
- Is the improvement rate reported per generation, over at least three generations?
- Is the evaluator held fixed and kept outside what the agent can edit?
- Is the improver also measured on a fixed reference target?

## Why the words matter

These terms are cheap to use, but the experiments behind them are not interchangeable. Stating which claim you are making tells readers which control to look for, and it also tells you which experiment to run. Most systems today are solid instances of autoresearch or self-evolution, and both are hard, useful problems in their own right. I would reserve "recursive" for the system that shows the curve bending upward.
