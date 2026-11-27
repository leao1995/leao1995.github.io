---
date: 2026-11-08
cite_key: li2026multiagent
title: "From Roles to Swarms: How LLM Multi-Agent Systems Have Evolved"
description: Four generations of multi-agent design, from hand-written roles to orchestrators, recursive agents, and asynchronous swarms, and what the field has learned about when more agents actually help.
tags: [agents, multi-agent]
math: false
references:
  - key: camel
    authors: Li et al.
    title: "CAMEL: Communicative Agents for \"Mind\" Exploration of Large Language Model Society"
    venue: NeurIPS 2023
    url: https://arxiv.org/abs/2303.17760
  - key: chatdev
    authors: Qian et al.
    title: "ChatDev: Communicative Agents for Software Development"
    venue: ACL 2024
    url: https://arxiv.org/abs/2307.07924
  - key: metagpt
    authors: Hong et al.
    title: "MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework"
    venue: arXiv 2023
    url: https://arxiv.org/abs/2308.00352
  - key: debate
    authors: Du et al.
    title: "Improving Factuality and Reasoning in Language Models through Multiagent Debate"
    venue: arXiv 2023
    url: https://arxiv.org/abs/2305.14325
  - key: autogen
    authors: Wu et al.
    title: "AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation"
    venue: arXiv 2023
    url: https://arxiv.org/abs/2308.08155
  - key: anthropic
    authors: Anthropic
    title: "How We Built Our Multi-Agent Research System"
    venue: Anthropic Engineering Blog 2025
    url: https://www.anthropic.com/engineering/built-multi-agent-research-system
  - key: moa
    authors: Wang et al.
    title: "Mixture-of-Agents Enhances Large Language Model Capabilities"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2406.04692
  - key: gptswarm
    authors: Zhuge et al.
    title: "Language Agents as Optimizable Graphs"
    venue: ICML 2024
    url: https://arxiv.org/abs/2402.16823
  - key: aflow
    authors: Zhang et al.
    title: "AFlow: Automating Agentic Workflow Generation"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2410.10762
  - key: maas
    authors: Zhang et al.
    title: "Multi-agent Architecture Search via Agentic Supernet"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2502.04180
  - key: chainofagents
    authors: Zhang et al.
    title: "Chain of Agents: Large Language Models Collaborating on Long-Context Tasks"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2406.02818
  - key: rlm
    authors: Zhang et al.
    title: "Recursive Language Models"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2512.24601
  - key: soa
    authors: Ishibashi and Nishimura
    title: "Self-Organized Agents: A LLM Multi-Agent Framework toward Ultra Large-Scale Code Generation and Optimization"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2404.02183
  - key: ttc
    authors: Park et al.
    title: "Scaling Discovery through Test-Time Communication"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.21032
  - key: agensh
    authors: Zhan et al.
    title: "Agensh: Scaling Organizational Intelligence to 1,024 Agents"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.26781
  - key: scalemas
    authors: Qi et al.
    title: "Scaling Multi-Agent Intelligence with Substrate-Centric Coordination"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.16120
  - key: modelswarms
    authors: Feng et al.
    title: "Model Swarms: Collaborative Search to Adapt LLM Experts via Swarm Intelligence"
    venue: ICML 2025
    url: https://arxiv.org/abs/2410.11163
  - key: genagents
    authors: Park et al.
    title: "Generative Agents: Interactive Simulacra of Human Behavior"
    venue: UIST 2023
    url: https://arxiv.org/abs/2304.03442
  - key: selfconsistency
    authors: Wang et al.
    title: "Self-Consistency Improves Chain of Thought Reasoning in Language Models"
    venue: ICLR 2023
    url: https://arxiv.org/abs/2203.11171
  - key: mast
    authors: Cemri et al.
    title: "Why Do Multi-Agent LLM Systems Fail?"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2503.13657
---

Within about three years, "multi-agent" has gone from a handful of agents role-playing a software company to systems that spawn hundreds of subagents and run for hours. The design has changed several times along the way, and each change answered a limitation of the one before. This post traces four generations of LLM multi-agent design, then turns to the question that has followed all of them: when do more agents actually help?

## Generation 1: role-based teams

The first wave borrowed its structure from human organizations. CAMEL {% include cite.html key="camel" %} had two agents role-play a user and an assistant to complete a task through conversation. ChatDev {% include cite.html key="chatdev" %} and MetaGPT {% include cite.html key="metagpt" %} cast agents as the staff of a software company, with a product manager, an architect, engineers, and testers, and passed work between them along a fixed pipeline. MetaGPT made the hand-offs more reliable by having each role produce a structured document, much as a real team relies on specifications rather than chat.

Debate was a second early pattern. Instead of assigning different roles, it gives several copies of a model the same problem: each proposes an answer and its reasoning, reads the others' answers, and revises over several rounds until they converge {% include cite.html key="debate" %}.

The appeal of this generation was that roles are easy to understand and a pipeline is easy to debug. Its limitation is that the structure is written by hand. The roles, the order of hand-offs, and who talks to whom are fixed before the task starts, so the system cannot adapt its organization to a task that does not fit the template.

## Generation 2: orchestration

The second generation replaced the fixed pipeline with a coordinator. Frameworks such as AutoGen {% include cite.html key="autogen" %} made multi-agent conversation a general programming abstraction, in which agents can be composed and routed flexibly. The most influential pattern to come out of this is *orchestrator–worker*: a lead agent plans the task, delegates pieces to worker agents, and assembles their results.

Anthropic's multi-agent research system is a clear example in production {% include cite.html key="anthropic" %}. A lead agent plans a research strategy and launches several subagents in parallel, each with its own context window; the subagents search and return condensed findings, and the lead decides whether more research is needed. On Anthropic's internal research evaluation it outperformed a single agent by 90.2%. The same report is candid about the cost: multi-agent runs used about 15 times more tokens than a chat, and token usage alone explained most of the variance in performance on the BrowseComp benchmark.

Layered designs are a close relative. Mixture-of-Agents {% include cite.html key="moa" %} stacks layers of models in which every agent reads all of the previous layer's outputs before writing its own.

A further step makes the organization itself the object of optimization. GPTSwarm {% include cite.html key="gptswarm" %} represents agents as a computational graph and optimizes both the prompts at each node and the connections between them. AFlow {% include cite.html key="aflow" %} searches over agentic workflows, and MaAS {% include cite.html key="maas" %} searches a supernet of multi-agent architectures to pick a configuration for each query. The structure that the first generation wrote by hand is now learned.

## Generation 3: recursive agents

The third generation came largely from a different problem: tasks too long for one context window. If a document, a codebase, or a reasoning chain does not fit, an agent can split the work and hand pieces to fresh instances of itself.

Chain of Agents {% include cite.html key="chainofagents" %} passes a long input through a sequence of worker agents, each reading one segment, before a manager produces the answer. Recursive Language Models {% include cite.html key="rlm" %} take the idea further: the long prompt is held in an external environment, and the model inspects it, splits it, and *recursively calls itself* on the pieces. Self-Organized Agents {% include cite.html key="soa" %} let agents spawn subordinate agents as a codebase grows, so the team's size scales with the task.

The distinctive property of this generation is that depth is decided at run time. The system creates as many levels of sub-agents as the task needs, rather than a fixed number set in advance. Notably, much of this work describes itself in the language of programming (invoke, fork, spawn, divide and conquer) rather than the language of teams, even though the result is a multi-agent system.

## Generation 4: asynchronous swarms

The newest generation drops the central coordinator. In a swarm, many agents act on local information and coordinate through a shared substrate, such as a message board, a common workspace, or shared memory, rather than through a manager that holds the global plan. Agents work asynchronously and in parallel, and can number in the dozens or more.

Recent systems show what this looks like in practice. In test-time communication {% include cite.html key="ttc" %}, agents with no predefined roles communicate through a shared directory, and a team of <i>k</i> communicating agents matches the success rate of 4<i>k</i> independent ones on ARC-AGI-3, an advantage that grows with team size. Agensh {% include cite.html key="agensh" %} removes the central orchestrator entirely: concurrent workers claim and self-assign sub-tasks, share findings, and merge progress asynchronously through a shared workspace, scaling to 1,024 agents. ScaleMAS {% include cite.html key="scalemas" %} has agents publish to a shared datastore of linked messages and read it through bounded search, so each agent's reading stays small at any group size; it ranks messages partly by how often they are cited and keeps working as agents drop out, continuing to scale up to 128 agents.

These gains are not unconditional. The same test-time communication study finds that independent agents can outperform communicating ones when compute is limited or when there is no clear measure of progress {% include cite.html key="ttc" %}.

The word "swarm" has several meanings in the literature, which is worth keeping straight. In one sense it means a population searching *weight space*, as in Model Swarms {% include cite.html key="modelswarms" %}, where a set of LLM experts collaboratively moves through weight space guided by the best checkpoints found. In another it means a society of agents interacting in *language*, of which Generative Agents {% include cite.html key="genagents" %}, with its town of agents that remember and plan, is an early example. In the sense used here, what makes a system a swarm is the absence of a single planner: coordination emerges from how agents share information, not from a manager that holds the global plan.

## Communication patterns

Across all four generations, the choice that matters most is often less "how many agents" than "who can see what." A few patterns recur:

- **Pipeline:** each agent passes its output to the next, as in role-based teams and Chain of Agents. Simple to follow, but an early error propagates downstream.
- **Broadcast:** every agent sees every other agent's message, as in debate and Mixture-of-Agents. Information spreads fully, but agents also converge, which can erase the diversity that made several agents useful.
- **Hub and spoke:** workers report only to an orchestrator. This keeps each worker's context clean and focused, which is one reason the pattern scales, but the orchestrator becomes a bottleneck.
- **Shared substrate:** agents read from and write to a common workspace or memory instead of messaging each other directly, as in swarms. This decouples agents in time, so they can work asynchronously.
- **Learned topology:** the connections themselves are optimized, as in GPTSwarm, so the communication graph is chosen for the task.

These patterns trade off the same few quantities: how much each agent sees, how fast errors spread, and how independent the agents stay. More communication is not uniformly better. Independence is valuable precisely because it keeps agents from making the same mistake together.

## What the field has learned: when do more agents help?

Each generation brought impressive demonstrations, but a common thread runs through the more careful evaluations: much of the benefit of a multi-agent system can come simply from using more compute.

A multi-agent system makes many more model calls than a single agent, and more calls on their own often improve results. Sampling a model several times and taking the majority answer, self-consistency {% include cite.html key="selfconsistency" %}, already gives large gains without any agents talking to each other. So a fair question to ask of any multi-agent result is whether it beats not just one agent, but the *same agents working independently* with the same total budget. Anthropic's own analysis, in which token usage explained most of the performance variance, points in the same direction.

Multi-agent systems also fail in characteristic ways. A study of failures across several frameworks {% include cite.html key="mast" %} grouped them into problems of system design, misalignment between agents, and weak verification of the final result. Communication can let one agent's error spread to the others, and agents that talk too much can converge on a shared wrong answer.

None of this means multi-agent systems do not work. They clearly help when the task has structure that one agent cannot handle, such as an input too long for one context, or work that genuinely parallelizes. Their most reliable advantages are often practical: shorter wall-clock time from parallel work, and smaller, cleaner contexts for each agent. The open question is narrower and more interesting than "do multiple agents help": it is *which interaction patterns add value beyond what the extra compute alone buys, and for which tasks.*

## Summary

LLM multi-agent design has moved from hand-written roles, to orchestrators that delegate, to recursive agents that decide their own depth, to swarms that coordinate without a central planner. Along the way, the structure that was first written by hand has increasingly been learned or decided at run time. The lesson that has followed every generation is to compare against the right baseline: before crediting an improvement to collaboration, check that it survives a comparison with the same agents working independently on the same budget.
