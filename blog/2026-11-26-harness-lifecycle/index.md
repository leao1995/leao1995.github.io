---
date: 2026-11-26
cite_key: li2026harness
title: "The Harness Lifecycle: Optimization, Adaptation, and Distillation"
description: An agent's harness is now treated as something to learn rather than hand-write. Three stages of that idea, what each has achieved, and the problems the field has already documented.
tags: [agents, harness]
math: false
references:
  - key: gepa
    authors: Agrawal et al.
    title: "GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2507.19457
  - key: metaharness
    authors: Lee et al.
    title: "Meta-Harness: End-to-End Optimization of Model Harnesses"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2603.28052
  - key: ahe
    authors: Lin et al.
    title: "Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2604.25850
  - key: skillopt
    authors: Yang et al.
    title: "SkillOpt: Executive Strategy for Self-Evolving Agent Skills"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2605.23904
  - key: rethinking
    authors: Wang et al.
    title: "Rethinking the Evaluation of Harness Evolution for Agents"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2607.12227
  - key: hda
    authors: Ding et al.
    title: "Harness-Delta Attribution: Dissecting Gains From Harness Evolution"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.22466
  - key: compound
    authors: Wang et al.
    title: "Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2607.14004
  - key: harnessbuy
    authors: Liu et al.
    title: "What Does a Harness Buy? Tokens, Mostly"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.04433
  - key: stale
    authors: Akgül et al.
    title: "When Agent Skills Go Stale: Runtime Behavior and Selective Maintenance in Evolving Environments"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.22525
  - key: tthe
    authors: Nie et al.
    title: "TTHE: Test-Time Harness Evolution"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2607.08124
  - key: harness2
    authors: Xu et al.
    title: "Harness^2: Recursive Agent Harnessing for an Open World"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.14224
  - key: meta2
    authors: Yuan et al.
    title: "Meta^2: Precomputing Reusable Knowledge for Online Harness Evolution in Long-Horizon Agents"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.05139
  - key: jitagent
    authors: Zhang et al.
    title: "JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2608.25593
  - key: ctxdistill
    authors: Snell et al.
    title: "Learning by Distilling Context"
    venue: arXiv 2022
    url: https://arxiv.org/abs/2209.15189
  - key: sia
    authors: Hebbar et al.
    title: "SIA: Self Improving AI with Harness & Weight Updates"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2605.27276
  - key: harnessx
    authors: Chen et al.
    title: "HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2606.14249
  - key: jomoha
    authors: Wu et al.
    title: "JoMoHa: Joint Model–Harness Optimization with Reinforcement Learning"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.11499
  - key: selfimproving
    authors: Shah et al.
    title: "Harnesses That Improve Themselves: A Unifying Framework for Self-Improving Agent Harnesses"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.22299
  - key: hcompile
    authors: Fan et al.
    title: "Harness Compilation: Which Decisions Should a Small Vision-Language Model Keep?"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.11231
---

A language model does not act on its own. Around its weights sits a *harness*: the system prompt, the tools it can call, the memory it reads and writes, the workflow that sequences its steps, and the code that parses its output and decides when to stop. For a long time the harness was written by hand and treated as fixed scaffolding. Over the past year it has become something to learn.

That shift has produced a fast-growing literature, and it is easier to follow if you split it into three stages, each answering a different question about the harness:

- **Optimization:** what is the best single harness for a family of tasks?
- **Adaptation:** how should the harness change for the task in front of it?
- **Distillation:** which parts of the harness should move into the model's weights?

This post describes what each stage does, where it stands, and the problems the field has already documented for it.

## Optimization: searching for a better harness

Harness optimization runs an outer loop around an agent. A proposer suggests a change to the harness, the changed agent is evaluated on a set of tasks, and the change is kept if it helps. Repeating the loop produces a better harness without touching the weights.

The search space has grown steadily. Early methods tuned a single prompt. GEPA {% include cite.html key="gepa" %} evolves prompts reflectively: an LLM reads the agent's execution traces, diagnoses what went wrong, and rewrites the prompts, and the paper reports that this can beat reinforcement learning with far fewer rollouts. Meta-Harness {% include cite.html key="metaharness" %} goes further and treats the *harness code itself* as the object of search, the logic that decides what to store, what to retrieve, and what to show the model. Its proposer reads the source code, scores, and execution traces of every earlier candidate, on the view that richer feedback than a single score leads to better proposals. Agentic Harness Engineering {% include cite.html key="ahe" %} makes this loop more disciplined for coding agents: every editable component gets a file-level representation, raw trajectories are distilled into evidence an evolving agent can read, and each edit carries a prediction that is checked against the next round's outcomes. SkillOpt {% include cite.html key="skillopt" %} treats a single skill document as the thing being trained, with a separate optimizer making bounded edits that are accepted only when they strictly improve a held-out validation score, borrowing the discipline of weight-space optimization.

**Documented challenge: many reported gains are not real.** The most important development in this area has been a series of careful re-evaluations. One found that, once compute is matched, automatically evolved harnesses failed to beat simple test-time scaling on a coding benchmark and generalized poorly to held-out tasks {% include cite.html key="rethinking" %}. Another split harness-evolution gains into parts and found that overfitting to the search set and extra test-time compute accounted for 54% and 14% of the gain on average, together more than half in most settings, with search-set gains often failing to transfer {% include cite.html key="hda" %}. A third tested whether gains build up over successive rounds and found that they compounded for only one of three methods, the one that built regression control into its loop {% include cite.html key="compound" %}.

**Documented challenge: harness effects are small relative to noise.** A study across seven models and three popular coding harnesses found that no harness led consistently, that differences between harnesses were bounded at a few points where they could be measured, and that swapping the harness changed about as many task outcomes as simply rerunning the same configuration {% include cite.html key="harnessbuy" %}. The practical lesson the authors draw is to report any harness difference next to a rerun.

Together these results have moved the field's attention from *generating* better candidates to *validating* them: deciding when a measured improvement is genuine.

## Adaptation: a harness for each task

Optimization produces one harness for a whole family of tasks. But different tasks may want different harnesses, and a harness tuned on average may be wrong for any particular task. A harness can also go out of date as conditions change: a study of agent skills found that after the environment changed, skills that had once helped could lower success by more than ten points and raise cost by nearly 40% compared with using no skill at all {% include cite.html key="stale" %}. Adaptation tailors the harness to the task at hand, and keeps it current.

Two styles have emerged. The first adapts at test time by search. TTHE {% include cite.html key="tthe" %} evolves the harness on each unlabeled test batch: agentic proposers generate candidates from execution traces and a judge picks one, without weight updates or answer labels. Harness<sup>2</sup> {% include cite.html key="harness2" %} refines the harness for each task with a contrastive propose-probe-compose step that needs no ground-truth verifier, and carries what it learns from those edits forward to future tasks. Meta<sup>2</sup> {% include cite.html key="meta2" %} moves the offline work one level up: instead of optimizing a shared harness, it learns reusable guidance on when and how to edit the harness, which an evolver then applies within each run to decide whether to keep the harness or change it. The second amortizes the adaptation into a trained model. JIT-Agent {% include cite.html key="jitagent" %} trains a "harness intelligence" model that builds and repairs a task-specific harness on the fly for any off-the-shelf model, so the cost of adapting is paid once, in training, rather than for every task.

**Documented challenge: staleness can be invisible.** The same study found that a stale skill could quietly erode efficiency while task success stayed flat {% include cite.html key="stale" %}. A harness that is degrading but still passes its tasks gives no clear signal that it needs adapting, so the hard part is often not how to adapt but knowing when.

## Distillation: moving the harness into the weights

A harness costs something at every call: a long system prompt, retrieved memories, and multi-step workflows all take tokens and time. If part of what the harness does could be absorbed into the model, the agent would need less scaffolding to run. Distillation is the stage that asks which parts of the harness should become weights.

The basic mechanism is older than agents. Learning by distilling context {% include cite.html key="ctxdistill" %} fine-tunes a model to produce, without the instructions or scratchpad, the answer it would have given with them, so the benefit of the context is absorbed into the parameters. Applied to agents, the idea is to train the model on the behavior its harness produces until it no longer needs the harness to produce it.

In practice, much recent work does not distill the harness away so much as *co-evolve* it with the weights. SIA {% include cite.html key="sia" %} uses a feedback agent that revises both the agent's scaffold and its weights, and reports that combining the two outperforms scaffold changes alone. HarnessX {% include cite.html key="harnessx" %} runs harness evolution and model training from a shared pool of trajectories within each iteration. JoMoHa {% include cite.html key="jomoha" %} trains a harness-generation policy and a task-execution policy jointly with reinforcement learning.

**Documented challenge: the harness and the model can drift out of step.** A harness is fitted to the model it was built with, so when the weights change, the old harness may no longer fit. JoMoHa measures this directly by holding one learned harness fixed and evaluating it with an earlier and a later model checkpoint: adding the same harness lowered success by 4.0 points with the earlier model but by 17.0 points with the later one {% include cite.html key="jomoha" %}. The later checkpoint was also weaker on its own, so the effect is partly a changed model, but the paper isolates a 13.0-point loss that comes from the harness fitting worse. The same thing happens when a harness moves to a stronger model. A harness evolved for one model and transferred unchanged to a stronger one fell from 42.5% to 30.0%, because the stronger model's longer reasoning compounded with the harness's long, uncompacted context; as the authors put it, updating model weights "makes older harness checks obsolete" {% include cite.html key="selfimproving" %}. Distillation changes the weights by design, so whatever harness remains has to be re-checked against the new model.

**Documented challenge: not every decision should move into the model.** Harness Compilation {% include cite.html key="hcompile" %} studies the division of work between a small frozen model and its harness, and finds that the answer depends on the kind of decision. For a small model, asking for evidence and writing open-ended queries could hurt, and were better handed to the harness, while bounded choices and reading supplied text could stay with the model. Its decision policies also transferred unevenly across models. Distillation is therefore not all-or-nothing: the useful question is which decisions belong where, and the answer changes with the model.

## How the stages connect

The three stages are not separate methods so much as three moments in the life of one harness. Optimization finds a good general harness. Adaptation fits it to each task. Distillation decides what to absorb into the model, after which the remaining harness can be optimized again for the new model. Read this way, the lifecycle is a loop, and a theme runs through all three of its documented problems: a harness change has to be shown to help under noisy, compute-matched measurement, and the harness has to keep fitting both the task and the model as either one changes.

## Summary

The harness has gone from fixed scaffolding to a learned object, and the work divides into optimizing one harness, adapting it per task, and distilling parts of it into the weights. Each stage has made real progress, and each has already met a documented problem: optimization gains that do not survive careful evaluation, harnesses that degrade without the success metric showing it, and harnesses and models that drift out of step or split their work poorly. These problems share a root, which is that a harness is only as good as the evidence that it helps and its fit with the model that runs it.
