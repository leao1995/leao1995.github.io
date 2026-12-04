---
date: 2026-12-03
cite_key: li2026compose
title: "Beyond Routing: Composing RL Experts in Multi-Teacher On-Policy Distillation"
description: Routed multi-teacher on-policy distillation is multi-task learning, and its tools apply. Prompts that need several skills at once are different. This post derives the natural target for them, shows why it favors RL experts over SFT experts, and reports what we found when we measured it on public RL experts.
tags: [on-policy distillation, multi-objective optimization, model composition, RL]
math: true
references:
  - key: ma2026mopd
    authors: Ma et al.
    title: "MOPD: Multi-Teacher On-Policy Distillation for Capability Integration in LLM Post-Training"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2606.30406
  - key: sener2018mtl
    authors: Sener and Koltun
    title: "Multi-Task Learning as Multi-Objective Optimization"
    venue: NeurIPS 2018
    url: https://arxiv.org/abs/1810.04650
  - key: kendall2018uncertainty
    authors: Kendall, Gal, and Cipolla
    title: "Multi-Task Learning Using Uncertainty to Weigh Losses for Scene Geometry and Semantics"
    venue: CVPR 2018
    url: https://arxiv.org/abs/1705.07115
  - key: chen2018gradnorm
    authors: Chen et al.
    title: "GradNorm: Gradient Normalization for Adaptive Loss Balancing in Deep Multitask Networks"
    venue: ICML 2018
    url: https://arxiv.org/abs/1711.02257
  - key: yu2020pcgrad
    authors: Yu et al.
    title: "Gradient Surgery for Multi-Task Learning"
    venue: NeurIPS 2020
    url: https://arxiv.org/abs/2001.06782
  - key: wang2021gradvac
    authors: Wang et al.
    title: "Gradient Vaccine: Investigating and Improving Multi-task Optimization in Massively Multilingual Models"
    venue: ICLR 2021
    url: https://arxiv.org/abs/2010.05874
  - key: liu2021cagrad
    authors: Liu et al.
    title: "Conflict-Averse Gradient Descent for Multi-task Learning"
    venue: NeurIPS 2021
    url: https://arxiv.org/abs/2110.14048
  - key: navon2022nash
    authors: Navon et al.
    title: "Multi-Task Learning as a Bargaining Game"
    venue: ICML 2022
    url: https://arxiv.org/abs/2202.01017
  - key: lin2019pareto
    authors: Lin et al.
    title: "Pareto Multi-Task Learning"
    venue: NeurIPS 2019
    url: https://arxiv.org/abs/1912.12854
  - key: liu2022autolambda
    authors: Liu et al.
    title: "Auto-Lambda: Disentangling Dynamic Task Relationships"
    venue: TMLR 2022
    url: https://arxiv.org/abs/2202.03091
  - key: finn2017maml
    authors: Finn, Abbeel, and Levine
    title: "Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks"
    venue: ICML 2017
    url: https://arxiv.org/abs/1703.03400
  - key: liu2026pmopd
    authors: Liu et al.
    title: "PMOPD: Task Ordering, Cycling, and Parameter-Update Subspace Protection in Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.34605
  - key: zhu2026upmopd
    authors: Zhu et al.
    title: "UP-MOPD: Update Projection in Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.08398
  - key: gao2026openmopd
    authors: Gao et al.
    title: "Open-MOPD: Diagnosing and Fixing Capability Imbalance in Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2608.19098
  - key: yang2026camopd
    authors: Yang et al.
    title: "Beyond Policy Discrepancy: Capability-Aware Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.26950
  - key: chang2026unimopd
    authors: Chang et al.
    title: "Strong Starts, Simple Recipes: Unified Multi-Teacher On-Policy Distillation from Multimodal Specialists"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.34397
  - key: kim2026immopd
    authors: Kim et al.
    title: "No Pain, More Gain: Iterative Merging for Effective Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.34745
  - key: liang2026branch
    authors: Liang et al.
    title: "Branch and Consolidate: A Unified Recipe for Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.32515
  - key: wang2026p2mopd
    authors: Wang et al.
    title: "P²-MOPD: Accelerating Multi-Teacher On-Policy Distillation via Parameter Priors"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.03953
  - key: liu2026fisher
    authors: Liu et al.
    title: "A Fisher-Geometric View of Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.26525
  - key: yang2026gopd
    authors: Yang et al.
    title: "Learning beyond Teacher: Generalized On-Policy Distillation with Reward Extrapolation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2602.12125
  - key: xu2026delta
    authors: Xu et al.
    title: "Composing What Each Teacher Learned: Delta Distillation for Multi-Teacher On-Policy Learning"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.10460
  - key: wu2026lopd2
    authors: Wu, Han, and Cai
    title: "Lightning OPD 2.0: Mitigating Style Bias in Cross-Teacher On-Policy Distillation for Large Reasoning Models"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2607.28449
  - key: sun2026trust
    authors: Sun et al.
    title: "Distill What You Trust: Reliability-Aware Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.23697
  - key: zhang2026cspd
    authors: Zhang et al.
    title: "Composable Soft-Prompt Distillation of RL Experts: Toward Continual Post-Training"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.27376
  - key: yue2026mrpd
    authors: Yue et al.
    title: "Replay, Don't Resample: Off-Policy Consolidation of Long-Horizon RL Experts"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.24059
  - key: liu2026gammaopd
    authors: Liu et al.
    title: "Beyond Token-Local Imitation: Reward-Compatible Temporal Credit Assignment for On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.16937
  - key: xie2026rethinking
    authors: Xie et al.
    title: "Rethinking Self-Distillation for Multi-Teacher Capability Merging"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.04272
  - key: wang2026genlimit
    authors: Wang et al.
    title: "On the Generalization Limitation of On-Policy Distillation for Post-RL Consolidation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2611.05609
  - key: wu2026weave
    authors: Wu, Han, and Cai
    title: "Lightning Weave: Improving the Accuracy–Efficiency Frontier of Reasoning Models through Capability Composition"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.14708
  - key: xu2026mopdrouter
    authors: Xu et al.
    title: "MOPD-Router: Rethinking Teacher Routing in Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.30837
  - key: tian2026road
    authors: Tian et al.
    title: "Beyond Domain-Routed Supervision: Cross-Teacher Guarding for Multi-Teacher On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.13521
  - key: hamidieh2026poem
    authors: Hamidieh et al.
    title: "PoEM: Predicting RL Outcomes from Existing Policies"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.30226
  - key: wu2026fusion
    authors: Wu et al.
    title: "Consolidating RLVR Capabilities Across Domains: A Deep Dive into Fusion Paradigms"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2608.27409
  - key: huang2026train4merge
    authors: Huang et al.
    title: "Train4Merge: RL or SFT—Which Yields Better Teachers for OPD-Based Model Merging?"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.32303
  - key: vojnovic2025grpo
    authors: Vojnovic and Yun
    title: "What is the Alignment Objective of GRPO?"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2502.18548
  - key: wu2026rpd
    authors: Wu et al.
    title: "Rethinking Relative Policy Differences Transfer of On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.13205
  - key: kurennoy2026mh
    authors: Kurennoy, Yarullin, and Reid
    title: "Metropolis–Hastings Dominates Importance Resampling for Policy Composition"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.03480
  - key: di2026offon
    authors: Di et al.
    title: "Understanding Off- vs On-Policy Distillation: A Tale of Distinct Training Objectives"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.38666
  - key: hunt2019
    authors: Hunt et al.
    title: "Composing Entropic Policies using Divergence Correction"
    venue: ICML 2019
    url: https://arxiv.org/abs/1812.02216
  - key: fu2025mathif
    authors: Fu et al.
    title: "Scaling Reasoning, Losing Control: Evaluating Instruction Following in Large Reasoning Models"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2505.14810
  - key: nguyen2026privileged
    authors: Nguyen et al.
    title: "Privileged Likelihood Is Not Automatically Value: Three Checks for Token Credit in On-Policy Self-Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2608.09263
  - key: shisa2025
    authors: Shisa.AI
    title: "Shisa V2.1 Qwen3 8B"
    venue: Hugging Face model card, 2025
    url: https://huggingface.co/shisa-ai/shisa-v2.1-qwen3-8b
  - key: shen2026credit
    authors: Shen et al.
    title: "From Generic Correlation to Input-Specific Credit in On-Policy Self Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2605.11613
  - key: jiang2026saopd
    authors: Jiang et al.
    title: "When Teachers Mislead: Spurious-Signal-Aware On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2608.03632
  - key: zhan2026traps
    authors: Zhan et al.
    title: "Distillation Traps and Guards: A Calibration Knob for LLM Distillability"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2604.18963
  - key: ma2026prepopd
    authors: Ma et al.
    title: "How Should Teachers Be Prepared? RL on Student-Induced States for On-Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.04950
  - key: gu2026copd
    authors: Gu et al.
    title: "Co-Evolving Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2604.27083
  - key: ardywibowo2026jolt
    authors: Ardywibowo et al.
    title: "A Good Self-Teacher Meets the Student Where They Are: Joint On-Policy Learning and Teaching"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2610.10447
  - key: li2026vpd
    authors: Li et al.
    title: "Learning from Language Feedback via Variational Policy Distillation"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2605.15113
  - key: acikgoz2026synergy
    authors: Acikgoz, Li, et al.
    title: "Understanding the Synergy between SFT, RLVR, and OPD in LLM Post-Training"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2609.31900
  - key: yin2025composable
    authors: Yin et al.
    title: "Learning Composable Chains-of-Thought"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2505.22635
  - key: xu2026compositionrl
    authors: Xu et al.
    title: "Composition-RL: Compose Your Verifiable Prompts for Reinforcement Learning of Large Language Models"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2602.12036
  - key: yuan2025fgx
    authors: Yuan et al.
    title: "From f(x) and g(x) to f(g(x)): LLMs Learn New Skills in RL by Composing Old Ones"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2509.25123
---

Multi-teacher on-policy distillation (MOPD) consolidates several RL-trained experts into one model. The student generates its own rollouts, and an expert scores each rollout token by token {% include cite.html key="ma2026mopd" %}. This post first shows that MOPD is a multi-objective optimization problem, so methods from multi-task learning apply to it directly. It then turns to prompts that need several skills at once, where that problem becomes harder. For those prompts, the post derives the natural target, discusses what it implies about how experts should be trained, and reports what happens when it is measured on public RL experts.

## 1. MOPD is multi-task learning, once prompts are routed

Let the experts $$\pi_1,\dots,\pi_K$$ be trained by RL from a shared base $$\pi_{\text{ref}}$$, one per domain $$d$$ with prompt distribution $$\mathcal{D}_d$$. Standard MOPD *routes* prompts: each prompt $$x$$ carries a domain label $$d(x)$$, and a rollout for $$x$$ is scored only by that domain's expert. In this post, routing means exactly this fixed assignment of one teacher per prompt. Training then minimizes

$$
\mathcal{L}(\theta)=\sum_d \rho_d\,\mathbb{E}_{x\sim\mathcal{D}_d}\,\mathbb{E}_{y\sim\pi_\theta(\cdot\mid x)}\Big[\sum_t \mathrm{KL}\big(\pi_\theta(\cdot\mid s_t)\,\|\,\pi_d(\cdot\mid s_t)\big)\Big],
$$

where $$s_t$$ is the prefix at step $$t$$ and $$\rho_d$$ are domain weights.

Each domain's term, the distillation loss toward that domain's expert, is one objective, and $$\mathcal{L}$$ is their weighted sum. MOPD is therefore a multi-objective problem solved by linear scalarization, which is the same structure as multi-task learning {% include cite.html key="sener2018mtl" %}. In a typical multi-objective problem the objectives conflict, so no single solution is best for all of them. Each choice of weights, or more generally each preference over the objectives, then selects a different point on the Pareto front, the set of solutions that cannot improve one objective without worsening another. In the ideal case, however, routed MOPD has no trade-off between its objectives. Because the domains' prompts do not overlap, a student with unlimited capacity can copy $$\pi_{d(x)}$$ on every prompt and minimize all the domain terms at once, so every choice of weights leads to the same solution. A real student has finite capacity, and its parameters are shared across domains. A step toward one domain's expert then also changes its behavior on other domains' prompts, and improving one domain can cost another. The Pareto front that appears in practice therefore comes from the student's limits, and it shrinks as capacity and optimization improve.

Multi-task learning has studied exactly this problem for years, and its main families of methods carry over to MOPD with each domain's distillation loss as one task.
- **Loss weighting.** Set the weights $$\rho_d$$ adaptively instead of fixing them, for example from each task's uncertainty {% include cite.html key="kendall2018uncertainty" %} or by equalizing gradient norms across tasks {% include cite.html key="chen2018gradnorm" %}.
- **Gradient manipulation.** Combine the per-domain gradients so that the update does not hurt any one domain, by projecting away the conflicting component {% include cite.html key="yu2020pcgrad,wang2021gradvac" %}, by maximizing the worst-case improvement {% include cite.html key="liu2021cagrad" %}, or by a bargaining solution among tasks {% include cite.html key="navon2022nash" %}.
- **Pareto methods.** Find a common descent direction for all objectives, which converges to a Pareto-stationary point {% include cite.html key="sener2018mtl" %}, or trace several points on the front for different preferences {% include cite.html key="lin2019pareto" %}. These target the trade-off that finite capacity creates.
- **Bilevel weighting.** Learn the task weights in an outer loop that optimizes held-out performance after an inner training step {% include cite.html key="liu2022autolambda" %}. Meta-learning a shared initialization that adapts quickly to each task {% include cite.html key="finn2017maml" %} also fits here, since it treats each teacher as a separate inner task.

<p class="callout"><strong>A note on this list.</strong> Some of these families have already been applied to MOPD. For example, projecting gradients or optimizer updates away from other domains {% include cite.html key="liu2026pmopd,zhu2026upmopd" %} is gradient manipulation, and reallocating the per-domain optimization budget {% include cite.html key="gao2026openmopd" %} is a form of loss weighting. I have not searched exhaustively, so others on the list may also have MOPD versions I missed.</p>

## 2. Recent progress in MOPD algorithms

Beyond these general methods, recent MOPD papers have proposed algorithms specific to distillation. They fall into the following groups:

| Direction | Representative work | What changes |
|---|---|---|
| Budget and balance | Open-MOPD {% include cite.html key="gao2026openmopd" %}, capability-aware weighting {% include cite.html key="yang2026camopd" %} | How the token-level optimization budget is split across domains, e.g. decoupling it from response length and steering it toward the largest student–teacher gaps |
| Initialization | Uni-MOPD {% include cite.html key="chang2026unimopd" %}, IM-MOPD {% include cite.html key="kim2026immopd" %}, Branch and Consolidate {% include cite.html key="liang2026branch" %}, P²-MOPD {% include cite.html key="wang2026p2mopd" %} | Where the student starts: a weight merge of the specialists, iterative merging, or a parameter prior built from the experts' task vectors |
| Interference | PMOPD {% include cite.html key="liu2026pmopd" %}, UP-MOPD {% include cite.html key="zhu2026upmopd" %}, Fisher-geometric MOPD {% include cite.html key="liu2026fisher" %} | Projecting gradients or optimizer updates away from other domains' subspaces, or solving a curvature-weighted merge |
| The target itself | Reward extrapolation {% include cite.html key="yang2026gopd" %}, delta targets {% include cite.html key="xu2026delta" %}, style debiasing {% include cite.html key="wu2026lopd2" %}, reliability weighting {% include cite.html key="sun2026trust" %} | Scaling, re-anchoring, or reweighting the teacher's signal before the student sees it |
| Other channels | Soft-prompt experts {% include cite.html key="zhang2026cspd" %}, replay of expert RL logs {% include cite.html key="yue2026mrpd" %}, discounted credit {% include cite.html key="liu2026gammaopd" %} | What carries the expert's knowledge, and how credit is assigned over time |

Three patterns stand out.
- **Routed recovery is close to saturated.** Recipes that start from a merge of the specialists recover 95–97% of their average gain {% include cite.html key="liang2026branch" %}. Uni-MOPD reports that a training-free merge already matches the score the base model reaches after 200 MOPD updates {% include cite.html key="chang2026unimopd" %}.
- **The starting point matters more than the loss.** Several of the largest gains above come from initialization or merging, rather than from a new distillation objective. On single-domain benchmarks, well-tuned off-policy SFT also matches MOPD at a fraction of the cost {% include cite.html key="xie2026rethinking" %}.
- **The open problems lie outside routed recovery.** They are prompts that need several skills, transfer beyond the teachers, and how the experts themselves are produced. The rest of this post covers all three.

## 3. Prompts that need several skills

Routing assumes that each prompt belongs to one domain. Real prompts often need several skills at once: solve this problem *and* answer in Swahili, or write this code *and* follow the format. On such a prompt, every requested skill is judged on the same response, and the skills can pull it in different directions. For a math problem that must be answered in Swahili, the math expert reasons most reliably in English while the language expert wants the whole answer in Swahili. Matching one expert can then cost the other even for a student with unlimited capacity, so unlike in routed MOPD, the trade-off lies in the target itself.

Routed MOPD is typically trained on single-domain data, so the student learns each skill on its own domain's prompts and has to combine the skills by itself at test time. It can do so in part. In a synthetic arithmetic task, a student distilled from two specialists that never saw the target compositions reaches 78% and 74% on them, while each specialist reaches only 1–2% {% include cite.html key="wang2026genlimit" %}. The same study finds a large gap on real tasks, however. An 8B student distilled from larger generalist teachers improves on every component benchmark but stays 18–24% below the better of its two teachers on tasks that combine the components. Part of this gap reflects the teachers' larger size, but mixed RL on the same component data, which no teacher caps, falls about as far below them (26% against 24%). This suggests that training on each skill separately is the main limitation.

The alternative is to train on composed prompts directly and let every relevant expert score the same rollout, so that the student distills toward a combination of the experts. I think this is the more interesting direction for MOPD. Several recent methods already score one rollout with several experts {% include cite.html key="xu2026delta,wu2026weave,sun2026trust" %}. Others relax hard routing on ordinary prompts, by choosing among all teachers at each token {% include cite.html key="xu2026mopdrouter" %} or by adding non-routed teachers as auxiliary critics on the same rollout {% include cite.html key="tian2026road" %}. The open questions are which combination to use, what it requires of the experts, and how much is lost when it is computed token by token.

## 4. The composition target: a product of experts

Assume each expert $$\pi_i$$ is trained by KL-regularized RL from the shared base $$\pi_{\text{ref}}$$, with task reward $$R_i$$ and coefficient $$\beta>0$$. Its optimum is a tilt of the base, and the log-ratio to the base recovers the reward:

$$
\pi_i(y\mid x)\propto\pi_{\text{ref}}(y\mid x)\,e^{R_i(x,y)/\beta},
$$

so

$$
r_i(x,y)\equiv\log\frac{\pi_i(y\mid x)}{\pi_{\text{ref}}(y\mid x)}=\frac{R_i(x,y)}{\beta}-\log Z_i(x).
$$

The log-ratio $$r_i$$ is called expert $$i$$'s shift, or its implicit reward. It can be computed from logits alone. The term $$\log Z_i(x)$$ is the log of the normalizer $$Z_i(x)=\sum_y\pi_{\text{ref}}(y\mid x)\,e^{R_i(x,y)/\beta}$$, and it depends on the prompt but not on the response. On a prompt that needs all the skills, the natural objective is the sum of the rewards, $$R_1+\dots+R_K$$, since it is highest when every skill succeeds. Solving that problem by the same KL-regularized RL, with the same base and the same $$\beta$$, gives $$\pi_{\text{ref}}\,e^{\sum_i R_i/\beta}$$. Each $$R_i/\beta$$ equals $$r_i$$ plus $$\log Z_i(x)$$, and those terms are constant across responses, so they disappear when the result is normalized. The optimum therefore multiplies the shifts, an observation that recent work also uses to predict RL outcomes from existing policies {% include cite.html key="hamidieh2026poem" %}:

$$
P^\star(y\mid x)\;\propto\;\pi_{\text{ref}}(y\mid x)\,e^{\sum_i r_i(x,y)}=\pi_{\text{ref}}(y\mid x)\prod_i\frac{\pi_i(y\mid x)}{\pi_{\text{ref}}(y\mid x)}.
$$

Two further facts make this the right default for "all skills at once".

- **It is a posterior.** Suppose each expert is the base conditioned on its skill succeeding, $$\pi_i=\pi_{\text{ref}}(\cdot\mid O_i)$$, and the skills are independent once the response is fixed, which holds for any deterministic verifier. Then Bayes' rule gives $$\pi_{\text{ref}}(y\mid O_1,\dots,O_K)=P^\star(y)$$. The skills may still conflict through $$y$$, and the product handles that conflict correctly.
- **Routing is a special case.** If a prompt does not ask for skill $$j$$, an ideal expert $$j$$ equals the base on it, its ratio is 1, and its factor drops out.

<details class="more" markdown="1">
<summary>Why the product is a posterior, in more detail</summary>

**Each expert as a conditioned base.** For a response $$y$$, let $$O_i$$ be the event that skill $$i$$ succeeds on it, such as "the answer is correct" or "the answer is in Swahili". The assumption is that expert $$i$$ is the base conditioned on that event:

$$
\pi_i(y)=\pi_{\text{ref}}(y\mid O_i)=\frac{\pi_{\text{ref}}(y)\,p(O_i\mid y)}{p(O_i)}.
$$

The expert keeps the base's preferences, removes the responses on which its skill fails, and renormalizes. Its ratio to the base, $$\pi_i/\pi_{\text{ref}}\propto p(O_i\mid y)$$, is then the likelihood that the skill succeeds. This is the hard-verifier limit of the KL-regularized expert above: with a binary reward and $$\beta\to0$$, the optimum is the base restricted to successes. For finite $$\beta$$ the likelihood is soft, with $$p(O_i\mid y)\propto e^{R_i/\beta}$$.

**The target.** On a composed prompt, the ideal distribution is the base conditioned on every skill succeeding, $$\pi_{\text{ref}}(y\mid O_1,\dots,O_K)\propto\pi_{\text{ref}}(y)\,p(O_1,\dots,O_K\mid y)$$.

**The assumption.** The joint likelihood factorizes, $$p(O_1,\dots,O_K\mid y)=\prod_i p(O_i\mid y)$$, when the skills are independent once the response is fixed. A deterministic verifier guarantees this: for a given $$y$$, whether the answer is correct and whether it is in Swahili are both fixed facts, so nothing random remains to correlate them. Substituting each likelihood by the expert's ratio gives

$$
\pi_{\text{ref}}(y\mid O_1,\dots,O_K)\;\propto\;\pi_{\text{ref}}(y)\prod_i\frac{\pi_i(y)}{\pi_{\text{ref}}(y)}=P^\star(y).
$$

**Conflict is allowed.** The assumption concerns independence given $$y$$, and the skills can still be strongly anti-correlated across responses. Under the base, responses that solve the problem are mostly in English and responses in Swahili are more often wrong, so the two success events are negatively correlated overall. The product does not need them to be independent overall: few responses satisfy both, and $$P^\star$$ concentrates on those few.

**When it fails.** The factorization breaks if two experts encode the same skill, which counts that skill twice, or if an expert's ratio encodes more than its skill. The measurements below show that the second case is common.

</details>

The product differs from the common alternative, a weighted geometric mean $$\prod_i\pi_i^{\rho_i}$$ with $$\sum_i\rho_i=1$$, only in strength. Writing each expert as $$\pi_i=\pi_{\text{ref}}\,e^{r_i}$$ gives

$$
\prod_i\pi_i^{\rho_i}=\prod_i\big(\pi_{\text{ref}}\,e^{r_i}\big)^{\rho_i}=\big(\pi_{\text{ref}}\big)^{\sum_i\rho_i}\,e^{\sum_i\rho_i r_i}=\pi_{\text{ref}}\,e^{\sum_i\rho_i r_i},
$$

where the last step uses $$\sum_i\rho_i=1$$. The geometric mean therefore tilts the base by a weighted average of the shifts instead of their sum. With equal weights, it is the product with every shift divided by $$K$$, which is the optimum for the same summed reward with $$K$$ times the KL coefficient. Two differences follow. The product applies each expert at the strength it was trained with. An expert that equals the base on a prompt also drops out of the product, whereas it still dilutes the geometric mean, so that the mean's strength depends on how many experts are in the pool.

**Beyond the teachers.** The product also explains when a consolidated student can outperform its teachers. On a composed prompt, no single expert has all the requested skills, so $$P^\star$$ is better than every expert by construction. On composed prompts, going beyond the teachers is therefore the same thing as composing them. On a single-skill prompt the situation is different. A student that minimizes reverse KL to one teacher reaches that teacher at the optimum and no further, so any gain beyond it has to come from somewhere else. Three sources appear in recent work:
- **Other experts' shifts.** Composing soft-prompt experts lifts GPQA-Diamond from 49.2 to 57.8, a gain that comes from the math prompt, and the composition's average (67.83) exceeds the oracle router that sends each benchmark to its own expert (66.61) {% include cite.html key="zhang2026cspd" %}. A training-free weight merge of the domain experts also beats the math expert on AIME 2025, at 54.9 against 52.3 {% include cite.html key="wu2026fusion" %}.
- **Extrapolation.** Scaling the implicit reward by a factor greater than one lets a distilled student surpass its domain teachers {% include cite.html key="yang2026gopd" %}. In the product view, this sharpens each factor beyond the expert's own strength.
- **The student's own generalization.** In a synthetic arithmetic task, a routed student that never trained on the target compositions reaches 78% and 74% on them, while each specialist reaches only 1–2% {% include cite.html key="wang2026genlimit" %}. Its training target cannot account for this gain, so it comes from how the student generalizes.

## 5. The shift is an implicit reward, which favors RL experts

The derivation above needs each shift to be a reward, and that holds only for an expert trained by KL-regularized RL. Routed distillation can be read the same way: on-policy distillation toward an expert is KL-regularized RL on the expert's implicit reward {% include cite.html key="yang2026gopd" %}.

An SFT expert has no such reading. Its shift $$\log\pi_{\text{SFT}}-\log\pi_{\text{ref}}$$ measures how the fine-tuning data differs from the base's own behavior, and that difference includes the data's style, length and phrasing along with its skill. Nothing in SFT ties the shift to a reward on the base's own outputs. This gives one account of a recent finding: at matched accuracy, RL teachers produce better students than SFT teachers in both single- and multi-teacher OPD {% include cite.html key="huang2026train4merge" %}. The authors attribute the advantage to RL teachers staying closer to the shared initialization, which is the same property seen from parameter space. The implicit-reward reading further predicts that the difference matters more for composition than for routed distillation, since the product multiplies every component of every shift.

Two caveats limit the argument.
- **RL as practiced is not exactly KL-regularized.** Whether an RL expert is a tilt of the base depends on how it was trained. Many recent experts are trained with GRPO and no KL penalty, so nothing ties their shift to a reward, and the shift is free to absorb habits. Even with a KL penalty, the stationary policy depends on details such as how advantages are normalized and how the KL term is estimated, and the standard GRPO choices do not give an exact tilt {% include cite.html key="vojnovic2025grpo" %}.
- **SFT shifts can still transfer.** Differences induced by task-specific SFT, measured against a matched reference, transfer through OPD about as consistently as RL-induced ones {% include cite.html key="wu2026rpd" %}. The claim is therefore about how cleanly a shift represents its skill, which matters most when shifts are multiplied.

<p class="callout"><strong>An untested prediction.</strong> At matched standalone accuracy, experts trained with a KL penalty toward the shared base, and with a training setup whose optimum is close to a tilt, should have shifts that track their own verifier better and carry less length or style, and they should compose better. I have not tested this, and I look forward to seeing more analysis of it.</p>

## 6. Composing token by token misses the target

The target $$P^\star$$ is defined over whole responses, but OPD trains the student one token at a time, on its own prefixes. The natural way to compose the experts in OPD is therefore to combine their next-token distributions at each prefix, and the methods that score one rollout with several experts all do this {% include cite.html key="xu2026delta,wu2026weave,sun2026trust" %}. The question is whether this per-token combination reaches $$P^\star$$.

Writing $$w_i=\pi_i/\pi_{\text{ref}}$$ for the per-token ratio at prefix $$s$$, the per-token product is

$$
q(a\mid s)=\pi_{\text{ref}}(a\mid s)\prod_i w_i(a\mid s),\qquad Z(s)=\sum_a q(a\mid s),\qquad \tilde q(a\mid s)=\frac{q(a\mid s)}{Z(s)}.
$$

The sequence target factorizes exactly into the unnormalized $$q$$ terms. Per-token training, however, normalizes at every step, so its fixed point is $$\tilde q$$, and

$$
\log P^\star(y)=\sum_t\log\tilde q(y_t\mid s_t)+\sum_t\log Z(s_t)-\log\mathcal{Z}.
$$

<details class="more" markdown="1">
<summary>The derivation, step by step</summary>

**The target factorizes into unnormalized terms.** Every model is autoregressive, so a response's probability is the product of its next-token probabilities over the prefixes $$s_t=(x,y_{<t})$$. Writing every model in the definition of $$P^\star$$ this way gives

$$
P^\star(y)\;\propto\;\prod_t\Big[\pi_{\text{ref}}(y_t\mid s_t)\prod_i w_i(y_t\mid s_t)\Big]=\prod_t q(y_t\mid s_t).
$$

Each factor $$q(\cdot\mid s)$$ is not a distribution, because its sum over next tokens is $$Z(s)$$, which is generally not 1. For two experts, $$Z(s)=1+\mathrm{Cov}_{\pi_{\text{ref}}(\cdot\mid s)}(w_1,w_2)$$.

**Per-token training reaches the normalized version.** Per-token OPD needs a valid next-token target at each prefix, so it uses $$\tilde q(a\mid s)=q(a\mid s)/Z(s)$$ and minimizes $$\sum_t\mathrm{KL}\big(\pi_\theta(\cdot\mid s_t)\,\|\,\tilde q(\cdot\mid s_t)\big)$$ on the student's prefixes. With enough capacity, the minimum is reached when $$\pi_\theta(\cdot\mid s)=\tilde q(\cdot\mid s)$$ at every visited prefix, so the student's sequence distribution becomes $$\prod_t\tilde q(y_t\mid s_t)$$.

**The two differ by the normalizers.** Substituting $$q(a\mid s)=Z(s)\,\tilde q(a\mid s)$$ into the factorization gives $$P^\star(y)\propto\prod_t\tilde q(y_t\mid s_t)\cdot\prod_t Z(s_t)$$. Taking logs, with $$\mathcal{Z}$$ the sequence-level normalizer of $$P^\star$$, yields the decomposition above.

**What the dropped term does.** $$Z(s_t)$$ depends on the prefix, and the prefix depends on earlier tokens, so $$S(y)=\sum_t\log Z(s_t)$$ differs across responses. $$P^\star$$ upweights responses whose prefixes are ones where the experts agree and downweights the rest. Per-token training normalizes this away at every step, so it loses a signal about where a path leads. Nothing is lost when $$Z(s)=1$$ at every prefix, which happens for a single expert and for experts whose ratios are uncorrelated under the base at every prefix.

**How large the error is.** Since $$P^\star\propto\big(\prod_t\tilde q\big)\,e^{S}$$, the distance from the per-token fixed point to the target is

$$
\mathrm{KL}\Big(\prod_t\tilde q\;\Big\|\;P^\star\Big)=\log\mathbb{E}\big[e^{S}\big]-\mathbb{E}[S]\;\approx\;\tfrac12\,\mathrm{Var}(S),
$$

with expectations under the per-token fixed point. The approximation holds when $$S$$ is close to Gaussian.

</details>

The missing term $$\sum_t\log Z(s_t)$$ measures how much the experts agree on the continuations from each prefix. Kurennoy et al. derive this local-normalizer identity for decoding and correct it with Metropolis–Hastings {% include cite.html key="kurennoy2026mh" %}. Di et al. give the corresponding backward recursion for geometric-mean targets in distillation {% include cite.html key="di2026offon" %}, and the same correction appears in max-entropy RL as divergence correction {% include cite.html key="hunt2019" %}. For a single expert $$Z(s)=1$$ at every prefix, which is why the issue never shows up in routed MOPD.

The term has a readable meaning in the limit of hard verifiers. Take two skills, and let $$A$$ and $$B$$ be the events that each succeeds on the final response, with probabilities taken over the base's continuations of a prefix. The per-token product then picks the next token $$a$$ at prefix $$s$$ in proportion to $$\pi_{\text{ref}}(a\mid s)\Pr(A\mid sa)\Pr(B\mid sa)$$, where $$sa$$ is the prefix extended by $$a$$. This treats the two skills' future success as independent, which is a naive-Bayes rule. The exact target uses $$\Pr(A\wedge B\mid sa)$$ instead. The correction is the pointwise mutual information between the two skills' success, so it matters only when the skills interact.

<details class="more" markdown="1">
<summary>Why the per-token product is naive Bayes</summary>

**Each expert's next-token rule.** In the hard-verifier limit, expert $$A$$ is the base conditioned on $$A$$ succeeding, $$\pi_A(y)=\pi_{\text{ref}}(y\mid A)$$. Its next-token distribution at a prefix $$s$$ then follows from Bayes' rule:

$$
\pi_A(a\mid s)=\pi_{\text{ref}}(a\mid s)\,\frac{\Pr(A\mid sa)}{\Pr(A\mid s)}.
$$

The expert takes the base's next-token probability and reweights each token by how much it raises the chance that $$A$$ eventually succeeds. Expert $$B$$ works the same way.

**The per-token product.** Each expert's ratio to the base is $$w_A(a\mid s)=\Pr(A\mid sa)/\Pr(A\mid s)$$, and likewise for $$B$$. Plugging both into the per-token product gives

$$
q(a\mid s)=\pi_{\text{ref}}(a\mid s)\,\frac{\Pr(A\mid sa)}{\Pr(A\mid s)}\,\frac{\Pr(B\mid sa)}{\Pr(B\mid s)}\;\propto\;\pi_{\text{ref}}(a\mid s)\,\Pr(A\mid sa)\,\Pr(B\mid sa),
$$

where the denominators depend only on $$s$$ and disappear after normalizing over $$a$$.

**The exact target.** $$P^\star$$ is the base conditioned on both skills succeeding, so the same Bayes step gives its next-token rule:

$$
P^\star(a\mid s)\;\propto\;\pi_{\text{ref}}(a\mid s)\,\Pr(A\wedge B\mid sa).
$$

**The difference.** Where the exact target uses the joint probability, the per-token product uses the product of the two marginals. That is what one would write if $$A$$ and $$B$$ were independent given the prefix, which is the naive-Bayes assumption. The ratio of the two rules is

$$
\log\frac{P^\star(a\mid s)}{\tilde q(a\mid s)}=\underbrace{\log\frac{\Pr(A\wedge B\mid sa)}{\Pr(A\mid sa)\Pr(B\mid sa)}}_{\text{pointwise mutual information}}+\text{const}(s).
$$

When the two skills' future success is independent after every next token, the mutual information is zero and the per-token product is exact. When the skills conflict, so that after some token either can succeed but rarely both, it is negative and the per-token product overweights that token. When they help each other, it is positive and the per-token product underweights it.

**Why the independence holds only at the end.** At the final response, $$A$$ and $$B$$ are independent given $$y$$ because the verifiers are deterministic, which is the assumption behind $$P^\star$$ being a posterior. At an intermediate prefix the response is not yet fixed, so whether each skill will eventually succeed depends on the same future tokens, and the two can be strongly correlated. The per-token product effectively applies the end-of-response independence at every prefix.

</details>

When the skills interact, the error can be large. Consider a toy model with two-token responses. The first token is $$a$$ or $$b$$, each with base probability 1/2, and the second token is one of four. After $$a$$, the four are equally likely: one satisfies only $$A$$, one satisfies only $$B$$, and the other two satisfy neither, so the two skills never both succeed. After $$b$$, one rarer token, with base probability $$\delta$$, satisfies both, and the other three satisfy neither. Each expert favors $$a$$ at the first token, because its own skill is more likely to succeed there, and the per-token product multiplies those preferences. With sharp experts, exact computation on this model gives the per-token product a joint success of $$\delta^2/(1/16+\delta^2)$$, below a single expert's $$\delta/(1/4+\delta)$$, while the exact target reaches 1. At $$\delta=0.1$$, the per-token product reaches 0.14 against 0.29 for a single expert, and it gets worse as the experts sharpen, falling from 0.23 to 0.14.

<details class="more" markdown="1">
<summary>The calculation</summary>

**Setup.** The second token has 4 possible values.
- After $$a$$, the base picks each of them with probability $$\tfrac14$$. One satisfies only $$A$$, one satisfies only $$B$$, and the other two satisfy neither.
- After $$b$$, the base gives probability $$\delta$$ to one token, which satisfies both $$A$$ and $$B$$, and splits the remaining $$1-\delta$$ equally among the other three, which satisfy neither.

With 2 first tokens and 4 second tokens there are $$2\times4=8$$ responses, so every distribution can be computed exactly. Each expert is the base tilted toward its own skill, $$\pi_A\propto\pi_{\text{ref}}\cdot\ell_A$$ with $$\ell_A=1$$ if $$A$$ holds and $$\epsilon$$ otherwise, and likewise for $$\pi_B$$. A smaller $$\epsilon$$ means a sharper expert.

**A single expert.** In the sharp limit $$\epsilon\to0$$, $$\pi_A$$ keeps only the responses on which $$A$$ succeeds. These are $$a$$ followed by the $$A$$ token, with base probability $$\tfrac18$$, and $$b$$ followed by the joint token, with base probability $$\tfrac12\delta$$. Its joint success is the share of the second,

$$
\frac{\tfrac12\delta}{\tfrac18+\tfrac12\delta}=\frac{\delta}{\tfrac14+\delta},
$$

and by symmetry the same holds for $$\pi_B$$.

**The per-token product.** At the first token, each expert's preference is the base probability times the chance that its own skill succeeds afterwards. Both experts give $$a$$ the factor $$\tfrac14$$ and $$b$$ the factor $$\delta$$, so the per-token product gives

$$
\tilde q(a)\propto\tfrac12\cdot\tfrac14\cdot\tfrac14,\qquad \tilde q(b)\propto\tfrac12\cdot\delta\cdot\delta.
$$

After $$a$$, no response satisfies both skills, and after $$b$$ the product concentrates on the joint token. Its joint success is therefore $$\tilde q(b)=\delta^2/(\tfrac1{16}+\delta^2)$$.

**The exact target.** $$P^\star$$ keeps only responses on which both skills succeed, which is $$b$$ followed by the joint token, so its joint success is 1.

**Numbers.** At $$\delta=0.1$$ these give 0.286 for a single expert and 0.138 for the per-token product. Computing the same quantities at finite sharpness, as $$\epsilon$$ goes from 0.1 to $$10^{-4}$$, the per-token product falls from 0.234 to 0.138 while a single expert rises from 0.194 to 0.286.

</details>

## 7. What real experts do

Theory says what to compute. The practical questions are whether each expert's shift actually represents its skill, how much the lookahead term matters, and what else the shift contains. I measured these with public experts.

**Setup.**
- **Models:** the non-thinking Qwen3-8B base with the Math and instruction-following (IF) experts released by Wu et al. {% include cite.html key="wu2026fusion" %}. Both experts were trained with GRPO from the same base.
- **Task 1: MathIF** {% include cite.html key="fu2025mathif" %}, math problems with one to three verifiable format constraints (360 unique prompts).
- **Task 2: math plus a response-language constraint** ("your entire answer must be in Swahili / Japanese"), built from English PolyMath problems (750 prompts). The IF expert was trained with RL on IFEval-style constraints, which include "respond in language X", so it also serves as the language expert for this task.
- **Estimating composed targets:** the composed target and its per-token version cannot be sampled directly. I estimate their expected metrics by drawing 16 responses per prompt from the base at temperature 1 and reweighting each response by the ratio of the target's probability to the base's, normalized within the prompt (self-normalized importance sampling). Only about 9% of samples carry effective weight, so targets far from the base are underweighted.

### 7.1 Each expert's shift has to be checked first

The first question is whether $$r_i$$ ranks responses by expert $$i$$'s own verifier within a prompt. This is the first check proposed for teacher log-ratios in single-teacher OPD {% include cite.html key="nguyen2026privileged" %}, applied here to composition. Values are within-prompt AUC: the probability that, for two responses to the same prompt, the one the verifier accepts has the larger shift, where 0.5 is chance. The cross terms pair each expert with the other skill's verifier. For composition they should be near 0.5, because an expert whose shift also tracks the other skill would count that skill a second time in the product.

| Expert and verifier | 8B, MathIF | 8B, math × language | 4B, MathIF |
|---|---|---|---|
| Math shift vs. answer correct | 0.63 | 0.70 | <span class="bad">0.53</span> |
| IF shift vs. constraint met | 0.66 | 0.65 | 0.66 |
| Cross term: Math shift vs. constraint met | 0.50 | 0.49 | <span class="bad">0.63</span> |
| Cross term: IF shift vs. answer correct | 0.48 | 0.48 | 0.46 |

<p class="table-note">Red marks a failed check: an own-skill AUC near chance, or a cross term well above 0.5.</p>

Both 8B experts pass, and each responds only to its own skill. The check also separates experts that fail. In the same release's Qwen3-4B suite, the IF expert passes at the 8B level, but the Math expert had no math gain on MathIF (correctness 0.492 against 0.499 for its base), and its shift is close to chance against correctness (0.53, with a 95% interval of 0.49 to 0.58). Its cross term against the constraint verifier (0.63) falls to 0.54 after adjusting for length, so most of it comes from response length rather than from math skill. A second failure is Shisa V2.1 {% include cite.html key="shisa2025" %}, an external Japanese chat model fine-tuned from the Qwen3-8B base with SFT and DPO, which I tested as a language expert on PolyMath problems asked in Japanese. It had an AUC of 0.46 for "is the answer Japanese", which dropped to 0.25 after adjusting for length. Its shift mostly encoded a preference for shorter answers, which is what the implicit-reward argument above predicts for an expert whose shift is not tied to a reward.

In short, an expert's shift should rank its own skill and ignore the other's before it is composed. The 8B math and IF experts, and the 4B IF expert, satisfy both conditions. The 4B math expert, which had no math gain, and the externally fine-tuned Japanese model do not, and in both failures the shift mostly reflects response length.

### 7.2 Each expert is a bundle

The check above shows that each shift ranks responses by its own skill, but a shift can track its skill and still contain much else. To see what else, I regress each expert's shift on three things that can be measured for every response: whether the answer is correct, whether the constraints are met, and the log of the response length. The regression is within prompts: each variable is centered per prompt, so the coefficients compare responses to the same prompt rather than easy prompts with hard ones. Each feature is standardized, so a coefficient is the change in the shift, in nats, for one standard deviation of that feature. On MathIF:

| Shift | Answer correct | Constraint met | Log length | $$R^2$$ |
|---|---|---|---|---|
| Math expert | +0.81 | +0.03 | −1.78 | 0.08 |
| IF expert | −0.57 | +1.89 | −5.85 | 0.12 |

Three things stand out.
- **Length outweighs skill.** For both experts, the length coefficient is larger than the coefficient of the expert's own skill. A response one standard deviation longer lowers the IF expert's shift by 5.85 nats, three times the effect of meeting the constraints.
- **Side effects on the other skill.** The IF expert slightly penalizes correct math, so its shift carries a cost to the skill it was not trained for.
- **Most of the shift is unexplained.** The three features explain only 8–12% of the variance in each shift, so the rest reflects style, phrasing, or other properties no verifier measures.

This matters for composition because the product multiplies everything in each shift, not only the skill. Both experts prefer shorter answers, so the composed target counts that preference twice. Under the composed target, estimated as in section 7.4, mean response length drops from 955 to 813 tokens.

### 7.3 A counterfactual prompt does not separate skill from habit

A tempting fix is to score each response under a prompt with expert $$i$$'s request removed and subtract:

$$
s_i(x,y)=r_i(x,y)-r_i(x\setminus\text{req}_i,\,y).
$$

If the habit were the same with and without the request, this would recover the skill exactly. It did not work. For the IF expert, deleting the constraint text moved its length coefficient only from −5.85 to −5.05, and its side effect on math stayed the same. For the Math expert, swapping in a different problem also removed part of the skill: the AUC against correctness fell from 0.61 to 0.57. The composed target built from the $$s_i$$ was slightly worse than the naive one.

The difference $$s_i$$ is not a new idea. Work on single-teacher distillation uses similar contrasts, swapping in another input or deleting the prompt, to separate the part of a teacher's signal that depends on the input from the part that does not {% include cite.html key="shen2026credit,jiang2026saopd" %}. The result here is that such a contrast does not remove a skill expert's habits, because the habit is present whether or not the skill is requested.

<p class="callout"><strong>An untested alternative: a null expert.</strong> The counterfactual fails because the habits are present whether or not the skill is requested. A different way to estimate them is to train a <em>null expert</em>, with the same base, the same RL recipe and the same prompts, but a reward that carries no information, for example a random reward per response or the real reward shuffled across responses to the same prompt. Its shift contains only what the recipe does regardless of the reward, so composing $$\pi_{\text{ref}}\prod_i\pi_i/\pi_{\text{null}}$$ would remove the part of each habit that the recipe causes. It would not remove habits that the reward itself induces, such as an IF expert writing short because short answers satisfy more constraints, and it needs an extra training run per recipe. I have not tested this.</p>

### 7.4 Composition helps; the lookahead adds little on MathIF

This section estimates how well each target would do if a student matched it exactly, without training one. On MathIF, the composed target $$P^\star$$ and its per-token version are estimated by reweighting base samples, as described in the setup. The single experts, sampled directly, give the reference: on composed prompts, the math expert reaches joint success 0.22 and the IF expert 0.23, against 0.19 for the base.

Composing the two experts helps. The composed target raises joint success over the base by +5.6 points (95% CI +3.2 to +8.0). The lookahead correction, the gap between $$P^\star$$ and the per-token product, adds only +0.85 (CI −0.1 to +1.9).

A small lookahead gain is what the naive-Bayes picture predicts when the skills barely interact, and on MathIF they barely do: the two experts' shifts are almost uncorrelated within a prompt (correlation +0.003). The gain grows on the prompts where the theory says it should:
- **Where the dropped term varies most.** The per-token product drops the agreement term $$S(y)=\sum_t\log Z(s_t)$$, and its error grows with how much $$S$$ varies across a prompt's responses. On the half of prompts where $$S$$ varies most, the gain is +1.4 points (CI +0.2 to +3.1).
- **Format constraints.** Constraints such as a required section structure or bullet layout decide how the whole derivation is laid out, so they compete with the math for the same tokens. On prompts with such constraints, the gain is +1.4 points (CI +0.1 to +3.0).
- **Language constraints.** Answering in another language changes the wording of every sentence of the derivation, which is the strongest competition with the math. On the 16 prompts with this constraint, the gain is +5.0 points (CI 0 to +12).

In short, on MathIF the composed target is clearly better than the base, but computing it token by token loses little, because math correctness and format constraints rarely compete for the same tokens.

### 7.5 A strong trade-off that is settled in the first tokens

The language task has the strongest trade-off between the two skills, because each expert gains its own skill at the cost of the other. All numbers in this section are on the same 200 prompts, described below:

| Model | Answer in requested language | Correct | Joint |
|---|---|---|---|
| Base | 0.13 | 0.45 | 0.11 |
| Math expert | 0.08 | 0.53 | 0.07 |
| IF expert | 0.76 | 0.27 | 0.23 |

Reweighting base samples cannot measure the composed targets here, because only 13% of base answers are in the requested language. Unlike the exact product, the per-token product can be sampled token by token, so I sampled 8 answers per prompt directly from it, on 200 prompts balanced across the two languages and three difficulty levels. The exact target $$P^\star$$ is the per-token product reweighted by $$e^{S(y)}$$, and $$S$$ is recorded during decoding, so the performance of $$P^\star$$ is then estimated by reweighting these samples. I checked this estimate with independence Metropolis–Hastings on the same samples {% include cite.html key="kurennoy2026mh" %}, which gave the same numbers. At 8 samples per prompt, the effective sample fraction is 29%, against 16% when base samples are reweighted to the same target.

- **Composition works.** The per-token product reaches 0.31 joint success with 81% of answers in the requested language, well above the base and above either expert.
- **The lookahead does not.** The exact product is ahead of the per-token product by +0.8 points (CI −1.9 to +3.5). The only significant effect is Japanese math correctness (+5.1 points), offset by a small drop in language accuracy.
- **The true gap may be larger.** The estimate for the exact product is a weighted average of 8 answers that were all drawn from the per-token product, so it cannot move far from the per-token product, and the fewer the answers, the closer it stays. Recomputing the gap with only 2, 4 or 8 answers per prompt gives +0.3, +0.3 and +1.0 points. The gap is still growing at 8 answers, so more samples would probably show a larger one, and 8 answers are too few to say how much larger.
- **The lookahead mainly shortens answers.** Mean length drops from 892 tokens under the per-token product to 608 under the exact product.
- **The Swahili failures are of a kind the lookahead cannot fix.** They are either a bare "Jibu ni: \boxed{45}" or long answers that degenerate into repetition.

Why is the gain small when the two experts trade off so strongly? At each prefix, the per-token product scores a candidate token by the product of the two skills' chances of success after it, $$\Pr(A\mid sa)\Pr(B\mid sa)$$, whereas the exact target uses the chance that both succeed, $$\Pr(A\wedge B\mid sa)$$. The per-token product therefore already sees that a Swahili opening lowers the chance of correct math. What it misses is only how the two chances are correlated. That correlation is large when both skills are still undecided after a token and their futures are tied, as in the toy model, where after $$a$$ either skill can succeed but never both. It is zero when one skill is already decided, because a chance of 0 or 1 cannot be correlated with anything.

The response language is decided early. Among the per-token product's samples, the language of the first 40 characters matches the final language verdict 92% of the time. Once the opening tokens pick the language, its chance of success is close to 0 or 1, so the per-token rule is nearly exact for the rest of the response, and also at the opening tokens themselves, since the rule is evaluated after each candidate token. My hypothesis is therefore that the lookahead matters for skills that stay undecided until late in the response, however strongly they trade off. I have not tested this directly, for example by estimating the two chances at opening prefixes with rollouts, or on a constraint that is settled only at the end, such as a required closing sentence.

On real experts, the dropped term also measures something other than this lookahead. Within a prompt, $$S(y)=\sum_t\log Z(s_t)$$ falls with response length (Spearman −0.43), and the first 128 tokens account for only 8% of its variance, so most of it builds up over the body of the response. This is why the exact target mainly shortens answers. In addition, $$S$$ ranks joint successes close to chance (AUC 0.53), and 1% of tokens carry 90% of its squared magnitude. In the 4B suite, where I inspected such tokens, they were mostly paragraph breaks, headers and sentence openers.

**What the two tests leave open.** Taken together, sections 7.4 and 7.5 show that composition helps on both tasks and that the per-token product already captures almost all of the gain. The lookahead added +0.85 points on MathIF and +0.8 on the language task, with confidence intervals that include zero on both. The large effect derived in section 6 has therefore not been observed, but these were also weak tests of it. On MathIF the two skills barely interact, and on the language task one skill is decided in the first tokens, which are the two cases where the theory itself predicts a small gap. In addition, the reweighting estimate stays close to the per-token product and probably understates the gap. A real test needs two things. The first is a benchmark of composed prompts whose skills stay undecided until late in the response and interact, for example code that must pass its tests while meeting a structural constraint, or a synthetic task in which the strength of the interaction can be set by hand, so that the gap is first reproduced and then varied. The second is an estimator that can move far from the per-token product, such as a learned lookahead or a student trained toward the exact target.

## 8. Training experts to be composed

Sections 7.2 and 7.3 place the main problem in the experts. Each expert's shift carries length and other habits along with its skill, and subtracting a counterfactual afterwards did not remove them. This raises the question of how an expert should be trained when its only job is to be consolidated or composed later. The goal differs from the usual one, because the best standalone expert is not necessarily the best teacher.

**What is already known for single teachers.** In single-teacher distillation, training the teacher for the student is an established idea, beyond the RL-versus-SFT comparison in section 5.
- A teacher can be fine-tuned with RL so that it becomes more distillable, or deliberately less {% include cite.html key="zhan2026traps" %}.
- RL on student-induced prefixes prepares a teacher to correct the student's mistakes {% include cite.html key="ma2026prepopd" %}.
- Experts can be co-trained with mutual OPD so that they do not drift out of each other's reach {% include cite.html key="gu2026copd" %}.
- A self-teacher's update improves the student only when its guidance suits the student's current abilities, which motivates training the teacher with its outcome reward plus a KL penalty toward the student {% include cite.html key="ardywibowo2026jolt" %}.
- A teacher that reads language feedback can be trained with KL-regularized RL whose reference is the current student, so that it stays a useful critic as the student improves {% include cite.html key="li2026vpd" %}.
- Adapting the teacher with RLVR and warming up the student with SFT both change how much OPD gains afterwards {% include cite.html key="acikgoz2026synergy" %}.

<p class="callout"><strong>An open research direction.</strong> For composition specifically, the only direct precedent I know of trains atomic skills with composable chain-of-thought formats and combines them by merging or multi-task learning {% include cite.html key="yin2025composable" %}. It uses SFT rather than RL experts, and no work I found varies how RL experts are trained and then measures composition on multi-skill prompts. Training experts for composition is therefore open, and the predictions below are concrete starting points.</p>

**Two more untested predictions.** Section 5 predicted that experts trained with a KL penalty toward the shared base should compose better. Two more predictions follow from the measurements, and neither has been tested.

1. **Shared habits should be removed during training, not afterwards.** Composition multiplies whatever the experts share, such as the preference for short answers in section 7.2, and subtracting a counterfactual afterwards did not remove it (section 7.3). The alternative is to keep each expert's off-skill behavior close to the base while it is trained, for example with length control, or with a KL penalty toward the base on prompts that do not request the expert's skill.
2. **Composition in the student probably depends on having seen compositions.** Section 3 cited a synthetic task in which a routed student composes two skills that neither specialist could combine. In that setup, the specialists were also trained on a small set of bridge examples, which compose each new skill with skills the base already had, and the paper does not test training without them. My guess is that these bridges, more than the choice of SFT or RL, make composition appear. RL on composed prompts improves composition in single models {% include cite.html key="xu2026compositionrl,yuan2025fgx" %}, and composable training formats help merged models {% include cite.html key="yin2025composable" %}, so this would be the expected result rather than a surprise. Its practical value would be a recipe: train each expert on its own skill composed with skills the base already has. This needs no data or verifier for the target combination, only for each new skill paired with existing ones.

## Takeaways

- **Routed MOPD is multi-task learning.** With one teacher per prompt, the objectives trade off only because the student's capacity is finite, so multi-task learning methods apply directly.
- **Composed prompts are where MOPD is genuinely multi-objective.** Multiplying the experts' shifts from a shared base is the target that corresponds to "all skills succeed", and averaging them gives the same target at a weaker strength.
- **The shift is an implicit reward, which favors RL experts.** Under KL-regularized RL it equals the task reward up to a constant, whereas an SFT expert's shift also carries the data's style. Experts trained without a KL penalty sit in between.
- **Check each expert before multiplying.** A within-prompt AUC of the shift against the expert's own verifier, raw and length-adjusted, is cheap and separated the experts that could be composed from those that could not.
- **The lookahead is still untested where it should matter.** The missing agreement term is exact theory and can be large in constructed examples. On real 8B RL experts it was under one point on both tasks, but both tasks are cases where the theory predicts a small gap: the skills barely interact on MathIF, and the response language is settled in the first tokens. Testing it needs composed prompts whose skills stay undecided until late and interact.
- **The expert is the bottleneck.** An RL expert's shift carries length and style along with its skill, the product amplifies whatever the experts share, and a request counterfactual did not separate the two. Experts meant for composition may need to be trained differently, for instance with a KL anchor to the shared base.
