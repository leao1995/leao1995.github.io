---
date: 2026-09-30
cite_key: li2026memory
title: "When to Curate, and Who Decides: A Map of Agent Memory"
description: Most agent memory systems make two choices without naming them. Separating when memory is curated from whether the curation is learned puts dozens of methods on one map, and shows where the open problems are.
tags: [agents, memory]
math: false
references:
  - key: reflexion
    authors: Shinn et al.
    title: "Reflexion: Language Agents with Verbal Reinforcement Learning"
    venue: NeurIPS 2023
    url: https://arxiv.org/abs/2303.11366
  - key: expel
    authors: Zhao et al.
    title: "ExpeL: LLM Agents Are Experiential Learners"
    venue: AAAI 2024
    url: https://arxiv.org/abs/2308.10144
  - key: voyager
    authors: Wang et al.
    title: "Voyager: An Open-Ended Embodied Agent with Large Language Models"
    venue: arXiv 2023
    url: https://arxiv.org/abs/2305.16291
  - key: awm
    authors: Wang et al.
    title: "Agent Workflow Memory"
    venue: ICML 2025
    url: https://arxiv.org/abs/2409.07429
  - key: mem0
    authors: Chhikara et al.
    title: "Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2504.19413
  - key: amem
    authors: Xu et al.
    title: "A-MEM: Agentic Memory for LLM Agents"
    venue: NeurIPS 2025
    url: https://arxiv.org/abs/2502.12110
  - key: memgpt
    authors: Packer et al.
    title: "MemGPT: Towards LLMs as Operating Systems"
    venue: arXiv 2023
    url: https://arxiv.org/abs/2310.08560
  - key: genagents
    authors: Park et al.
    title: "Generative Agents: Interactive Simulacra of Human Behavior"
    venue: UIST 2023
    url: https://arxiv.org/abs/2304.03442
  - key: rap
    authors: Kagaya et al.
    title: "RAP: Retrieval-Augmented Planning with Contextual Memory for Multimodal LLM Agents"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2402.03610
  - key: longllmlingua
    authors: Jiang et al.
    title: "LongLLMLingua: Accelerating and Enhancing LLMs in Long Context Scenarios via Prompt Compression"
    venue: ACL 2024
    url: https://arxiv.org/abs/2310.06839
  - key: retroformer
    authors: Yao et al.
    title: "Retroformer: Retrospective Large Language Agents with Policy Gradient Optimization"
    venue: ICLR 2024
    url: https://arxiv.org/abs/2308.02151
  - key: memr1
    authors: Yan et al.
    title: "Memory-R1: Enhancing Large Language Model Agents to Manage and Utilize Memories via Reinforcement Learning"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2508.19828
  - key: memalpha
    authors: Wang et al.
    title: "Mem-α: Learning Memory Construction via Reinforcement Learning"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2509.25911
  - key: selfrag
    authors: Asai et al.
    title: "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection"
    venue: ICLR 2024
    url: https://arxiv.org/abs/2310.11511
  - key: jitmem
    authors: Zhou, Li, et al.
    title: "Just-in-Time Memory: Learning to Curate Task-Adaptive Memory for LLM Agents"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.27334
---

An LLM agent starts every task from scratch. Whatever it learned solving the last hundred tasks is gone unless something writes it down and something reads it back. Agent memory is that something, and the literature on it has grown fast: reflections, insight cards, skill libraries, workflows, fact stores, linked notes, operating-system-style paging.

It is easy to compare these systems on their storage format, but the format is the least interesting difference between them. Two other choices matter more, and most papers make them without naming them. First, *when* is the raw experience turned into something compact and reusable? Second, *who* decides how to do that: a fixed prompt, or a policy that is trained? This post uses those two questions to put the main methods on one map, and to show where the open problems are.

## Two questions

Every memory system eventually has to compress experience. A trajectory from a single task can run to thousands of tokens, and nobody can put a hundred of them into a context window. The two questions are about how that compression happens.

**When is memory curated?** One option is to curate at *write time*: when a task ends, distill the trajectory into an artifact such as a reflection, an insight, or a skill, and store only the artifact. The other option is to curate at *read time*: store the raw trajectory, and decide what to extract from it only when a new task arrives and asks for help.

**Is the curation learned?** One option is a *prompted* or heuristic curator: a frozen LLM following hand-written instructions, or a fixed scoring rule, deciding what to keep. The other is a *learned* curator: a policy trained, usually with reinforcement learning, from whether the memory it produced actually helped.

The two questions are independent, so they give four cells.

| | Prompted or heuristic curator | Learned curator |
|---|---|---|
| **Write-time** | Reflexion, ExpeL, Voyager, AWM, Mem0, A-MEM | Retroformer, Memory-R1, Mem-α |
| **Read-time** | Generative Agents, RAP, LongLLMLingua (compression) | Self-RAG (gating), JitMem |

## Write-time curation

Most memory systems curate at write time, and most do it with a prompt. Reflexion {% include cite.html key="reflexion" %} asks the agent, after a failed attempt, to write a verbal reflection that it reads on the next try. ExpeL {% include cite.html key="expel" %} gathers experience across a set of training tasks and extracts natural-language insights that it recalls at inference. Voyager {% include cite.html key="voyager" %} keeps a growing library of executable skills, adding a skill once it is verified to work, and Agent Workflow Memory {% include cite.html key="awm" %} induces reusable workflows from past trajectories. Systems built for long conversations follow the same pattern: Mem0 {% include cite.html key="mem0" %} extracts salient facts and consolidates them with add, update, and delete operations, A-MEM {% include cite.html key="amem" %} stores linked atomic notes that are rewritten as new ones arrive, and MemGPT {% include cite.html key="memgpt" %} lets the model page information in and out of its own context.

Write-time curation is attractive because it is cheap to read. The expensive step happens once, when the task ends, and every later lookup retrieves a short, ready-made artifact.

The cost is less visible. To write a compact artifact, the curator has to decide *what will matter later* before it knows what later will ask. A detail that looks incidental to the task that produced it can be exactly what a different future task needs, and once the trajectory has been distilled and discarded, that detail is gone. Write-time curation trades away information it cannot get back, in exchange for cheap reads.

## Read-time curation

Read-time curation keeps the raw experience and defers the decision. Generative Agents {% include cite.html key="genagents" %} is an early example: each agent keeps a stream of raw observations and, at retrieval time, scores every memory by a weighted combination of recency, importance, and relevance to the current situation. RAP {% include cite.html key="rap" %} retrieves past experiences that match the current situation for planning. Prompt compression points the same way from a different direction: LongLLMLingua {% include cite.html key="longllmlingua" %} compresses a long context *conditioned on the question*, so what survives depends on what is being asked.

The advantage of reading late is that the curator knows the task. It can pull out the part of an old trajectory that bears on the problem in front of it, rather than whatever looked important when the trajectory was written. The cost moves to the other end: every read now has to process raw experience, which is slower and more expensive than retrieving a ready-made artifact.

## Learning the curator

The second question asks whether the curation policy is fixed or trained. Most systems in both rows are prompted: a capable LLM is told what to keep and trusted to do it well. Learning the curator means training it from the outcome, so that it keeps what actually helps rather than what a prompt says should help.

Most learned curators sit on the write side. Retroformer {% include cite.html key="retroformer" %} trains a retrospective model with policy gradients to rewrite an agent's prompt from feedback. Memory-R1 {% include cite.html key="memr1" %} trains a memory manager with reinforcement learning to choose among add, update, delete, and no-op operations, and Mem-α {% include cite.html key="memalpha" %} learns, also with RL, what to store, how to organize it, and when to update it.

Learning at write time runs into a hard credit-assignment problem. Whether a memory written today was worth writing is only revealed by some future task that may or may not retrieve it, possibly many steps later. The reward for a write is delayed and diffuse.

On the read side, Self-RAG {% include cite.html key="selfrag" %} learns when to retrieve and critiques what it retrieved, a form of learned read-time control over a retrieval corpus. In our recent work on Just-in-Time Memory {% include cite.html key="jitmem" %}, we took the read-time cell more directly: keep raw trajectories, and train a curator to assemble a compact, task-specific payload for each new task. Because the payload is used on the same task it was built for, the curator is rewarded by that task's success immediately, which removes the delayed-credit problem that write-time learning faces. We found that even an untrained curator was competitive with write-time baselines, and that training it improved further, which suggests that a good part of the gain comes from *reading late* and not only from learning.

## Open questions

The map makes a few open problems easier to see.

**Long trajectories.** Read-time curation assumes the raw experience can be stored and processed when it is needed. For long-horizon tasks a single trajectory can become very long, and keeping and re-reading every one of them is not free. Some compression at write time is probably unavoidable at that scale, so the interesting question is how to combine the two: what to keep raw, what is safe to summarize early, and how to avoid discarding the details that read-time curation depends on.

**The cost of reading.** Read-time curation pays at every read. How that cost scales with the size of the memory, and when it stops being worth paying, is not well measured.

## Summary

Agent memory systems differ less in what they store than in when they decide what to keep and who makes that decision. Write-time curation is cheap to read but commits early and loses information; read-time curation keeps that information but pays at every read. Prompted curators are simple, while learned ones can keep what actually helps, but learning at write time has to solve delayed credit assignment. Naming the two choices makes these trade-offs explicit, and it is a useful first question to ask of any new memory system: when does it curate, and who decides?
