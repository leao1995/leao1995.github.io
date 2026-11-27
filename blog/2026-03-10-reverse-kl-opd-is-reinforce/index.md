---
date: 2026-03-10
revisions:
  - date: 2026-06-10
    note: Added the section "The teacher is a proxy".
cite_key: li2026opd
title: "Reverse-KL On-Policy Distillation Is Secretly REINFORCE"
description: Why on-policy distillation with a reverse KL needs a policy-gradient estimator, why naive backprop silently fails, in what sense it is still distillation and not RL, and how a process reward model can correct the teacher almost for free.
tags: [on-policy distillation, post-training, RL]
math: true
references:
  - key: ross2011
    authors: Ross, Gordon, and Bagnell
    title: "A Reduction of Imitation Learning and Structured Prediction to No-Regret Online Learning"
    venue: AISTATS 2011
    url: https://arxiv.org/abs/1011.0686
  - key: agarwal2024
    authors: Agarwal et al.
    title: "On-Policy Distillation of Language Models: Learning from Self-Generated Mistakes"
    venue: ICLR 2024
    url: https://arxiv.org/abs/2306.13649
  - key: gu2024
    authors: Gu et al.
    title: "MiniLLM: On-Policy Distillation of Large Language Models"
    venue: ICLR 2024
    url: https://arxiv.org/abs/2306.08543
  - key: levine2018
    authors: Levine
    title: "Reinforcement Learning and Control as Probabilistic Inference: Tutorial and Review"
    venue: arXiv 2018
    url: https://arxiv.org/abs/1805.00909
  - key: rethinkingopd
    authors: Li et al.
    title: "Rethinking On-Policy Distillation of Large Language Models: Phenomenology, Mechanism, and Recipe"
    venue: arXiv 2026
    url: https://arxiv.org/abs/2604.13016
  - key: teacherhacking
    authors: Tiapkin et al.
    title: "On Teacher Hacking in Language Model Distillation"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2502.02671
  - key: mathshepherd
    authors: Wang et al.
    title: "Math-Shepherd: Verify and Reinforce LLMs Step-by-step without Human Annotations"
    venue: arXiv 2023
    url: https://arxiv.org/abs/2312.08935
---

On-policy distillation (OPD) has become a standard tool for post-training language models: the student generates its own text, a larger teacher scores every token, and the student is pulled toward the teacher. It is usually filed under distillation. However, if you write down the gradient of the most common OPD objective, the reverse KL, you get exactly the REINFORCE estimator from reinforcement learning, with the teacher–student log-ratio playing the role of the reward.

This post works through that derivation. It explains why the reverse KL needs a policy-gradient estimator while the forward KL does not, why the obvious implementation silently computes a gradient of zero, and in what sense the method is still distillation even though its updates are policy gradients.

## Why on-policy

Classic knowledge distillation trains the student on text the teacher wrote. This is off-policy: at test time the student conditions on its *own* earlier tokens, which it never saw during training. A small early mistake puts the student in a state the training data never covered, and errors compound from there. This is the exposure-bias problem, the same failure that DAgger was designed to fix in imitation learning {% include cite.html key="ross2011" %}.

On-policy distillation removes the mismatch by training on the student's own samples. The student generates a sequence, the teacher scores each token in that sequence, and the student learns on exactly the states it will visit at test time {% include cite.html key="agarwal2024,gu2024" %}.

## Setup

Let $$s$$ be a prefix and $$a$$ a continuation, which can be one token or a block of tokens. The student is $$\pi_\theta(a\mid s)$$ and the teacher is $$p_T(a\mid s)$$. Both factorize over tokens:

$$
\pi_\theta(a\mid s)=\prod_{j}\pi_\theta(w_j\mid s,w_{<j}).
$$

Distillation means making $$\pi_\theta$$ close to $$p_T$$. In OPD this is done on the student's own prefixes: the student generates the prefix $$s$$, so the states the loss is computed on are always on-policy. On those prefixes, both directions of the KL are valid OPD objectives, and both remove the exposure-bias mismatch. They differ in only one respect, which is where the *next* action $$a$$ in the loss is sampled from. The forward KL takes it from the teacher, while the reverse KL takes it from the student. That single difference decides whether the gradient needs a policy-gradient estimator.

## The forward KL is weighted maximum likelihood

The forward KL is

$$
\mathrm{KL}(p_T\,\|\,\pi_\theta)=\sum_a p_T(a\mid s)\log p_T(a\mid s)-\sum_a p_T(a\mid s)\log\pi_\theta(a\mid s).
$$

The first term does not depend on $$\theta$$, so the gradient is

$$
\nabla_\theta\,\mathrm{KL}(p_T\,\|\,\pi_\theta)=-\,\mathbb{E}_{a\sim p_T}\big[\nabla_\theta\log\pi_\theta(a\mid s)\big].
$$

The expectation is over the teacher, and the teacher does not depend on $$\theta$$. So $$\theta$$ appears only inside the integrand, and the gradient is an ordinary maximum-likelihood gradient on teacher-sampled next actions, taken at the student's own prefixes. There is no policy gradient here. The forward KL is also *mode-covering*: the student is penalized wherever the teacher has mass that the student lacks, so it spreads its probability over all of the teacher's modes.

## The reverse KL needs REINFORCE

The reverse KL swaps the arguments:

$$
\mathrm{KL}(\pi_\theta\,\|\,p_T)=\mathbb{E}_{a\sim\pi_\theta}\big[f_\theta(a)\big],
\qquad
f_\theta(a)=\log\frac{\pi_\theta(a\mid s)}{p_T(a\mid s)}.
$$

It is *mode-seeking*: the student is penalized for putting mass where the teacher has little, so it concentrates on the teacher's dominant modes instead of averaging over all of them. For generation this is often what you want, because a student that hedges across the teacher's modes tends to produce text that matches none of them.

The catch is that $$\theta$$ now appears in *two* places: in the sampling distribution $$\pi_\theta$$, which decides which continuations get drawn, and in the integrand $$f_\theta$$. Writing the expectation as a sum and applying the product rule gives two terms:

$$
\nabla_\theta\,\mathrm{KL}(\pi_\theta\,\|\,p_T)
=\underbrace{\sum_a \big[\nabla_\theta\pi_\theta(a)\big]\,f_\theta(a)}_{\text{(I) which samples get drawn}}
\;+\;\underbrace{\sum_a \pi_\theta(a)\,\nabla_\theta f_\theta(a)}_{\text{(II) the value of each sample}} .
$$

For term (I), the log-derivative identity $$\nabla_\theta\pi_\theta=\pi_\theta\,\nabla_\theta\log\pi_\theta$$ turns it into an expectation:

$$
\text{(I)}=\mathbb{E}_{a\sim\pi_\theta}\big[f_\theta(a)\,\nabla_\theta\log\pi_\theta(a\mid s)\big].
$$

For term (II), the teacher term in $$f_\theta$$ does not depend on $$\theta$$, so $$\nabla_\theta f_\theta=\nabla_\theta\log\pi_\theta$$, and

$$
\text{(II)}=\mathbb{E}_{a\sim\pi_\theta}\big[\nabla_\theta\log\pi_\theta(a)\big]=\sum_a\nabla_\theta\pi_\theta(a)=\nabla_\theta\sum_a\pi_\theta(a)=\nabla_\theta 1=0 .
$$

Term (II) vanishes, so the exact gradient is pure term (I):

$$
\nabla_\theta\,\mathrm{KL}(\pi_\theta\,\|\,p_T)
=\mathbb{E}_{a\sim\pi_\theta}\Big[\log\frac{\pi_\theta(a\mid s)}{p_T(a\mid s)}\,\nabla_\theta\log\pi_\theta(a\mid s)\Big].
$$

This is the REINFORCE estimator. Read as gradient *ascent* on a reward, the reward is

$$
R(a)=\log p_T(a\mid s)-\log\pi_\theta(a\mid s),
$$

the teacher–student log-ratio. Continuations the teacher likes more than the student currently does get reinforced, and the rest get suppressed.

## A common implementation mistake

A tempting but wrong way to code the reverse KL is to sample $$a^{(i)}\sim\pi_\theta$$, compute the loss $$\frac1k\sum_i\big(\log\pi_\theta(a^{(i)})-\log p_T(a^{(i)})\big)$$, and call `.backward()`. It looks like a direct Monte Carlo estimate of the KL, which is why it is easy to write. However, autograd treats the samples as fixed data and differentiates only the explicit $$\log\pi_\theta$$ in the loss. That is term (II), which we just showed is zero in expectation. Term (I), the effect of $$\theta$$ on *which* samples get drawn, is missing entirely.

The result is a gradient that is close to zero and biased, so the student barely moves toward the teacher. The fix is to put the score function in explicitly with a surrogate loss whose gradient equals the REINFORCE estimator:

$$
\widehat{\mathcal L}=\frac1k\sum_{i=1}^{k}\operatorname{sg}\!\big(f_\theta(a^{(i)})-b\big)\,\log\pi_\theta\big(a^{(i)}\mid s\big),
\qquad a^{(i)}\sim\pi_\theta(\cdot\mid s),
$$

where $$\operatorname{sg}$$ is stop-gradient, so the coefficient is a detached scalar, and $$b$$ is a baseline. A leave-one-out baseline over the $$k$$ samples, $$b_i=\frac1{k-1}\sum_{j\neq i}f_\theta(a^{(j)})$$, reduces variance without adding bias. This is the same trick behind RLOO and GRPO.

One detail comes for free. Because $$\log\pi_\theta(a\mid s)$$ is a sum over tokens, the score gradient is a sum of per-token gradients, so the advantage of a sampled block is broadcast to every token in it. Credit assignment comes out of the math rather than being imposed.

## Distillation or RL?

If the reverse KL is optimized with REINFORCE, is OPD just reinforcement learning? The updates are identical, but the objectives are not the same kind of thing.

Consider the KL-regularized RL objective with the teacher as the reference policy and some reward $$r$$:

$$
J(\theta)=\mathbb{E}_{a\sim\pi_\theta}\big[r(s,a)\big]-\mathrm{KL}\big(\pi_\theta\,\|\,p_T\big).
$$

Its optimum has a closed form, the tilted teacher $$q(a\mid s)\propto p_T(a\mid s)\,e^{r(s,a)}$$. Substituting $$r=\log q-\log p_T+\log Z$$ into $$J$$ makes the $$\log p_T$$ terms cancel, which leaves

$$
J(\theta)=-\,\mathrm{KL}\big(\pi_\theta\,\|\,q\big)+\log Z(s).
$$

The normalizer $$\log Z(s)$$ does not depend on $$\theta$$, so maximizing $$J$$ and minimizing $$\mathrm{KL}(\pi_\theta\,\|\,q)$$ have the same gradients. This is the standard RL-as-inference identity {% include cite.html key="levine2018" %}. Plain OPD is the special case $$r=0$$, where $$q=p_T$$ and the objective is just to stay close to the teacher.

The identity says the two objectives are the same: maximizing a reward $$r$$ with a KL penalty toward the teacher, and minimizing the reverse KL to the tilted teacher $$q$$, have the same optimum and the same gradients. Calling OPD "RL" or "distillation" is therefore a choice of description, not of algorithm. Note that this $$r$$ is an extra signal added to the objective, different from the per-sample reward $$R(a)$$ in the previous section, which comes out of the KL itself. Plain OPD has $$r=0$$.

## The teacher is a proxy

The derivation above makes something explicit that is easy to overlook. OPD maximizes the reward $$R(a)=\log p_T(a\mid s)-\log\pi_\theta(a\mid s)$$, which measures how much the teacher prefers a continuation over the student. That is not the objective we usually care about. For a reasoning task, what we want is final accuracy, and agreement with the teacher is only a proxy for it. The previous section made the same point from the other side: plain OPD has $$r=0$$, so its target is the teacher itself, and the student can be no better than the teacher it imitates.

This places OPD between the two standard ways of post-training a model. Supervised fine-tuning trains on text the model did not write, and its target, the likelihood of that text, is not the accuracy we want. Reinforcement learning with a verifiable reward trains on the model's own samples and optimizes accuracy directly, but it scores a whole completion with a single number. OPD trains on the model's own samples like RL, while scoring every token like SFT, and like SFT its target is a proxy.

| | Data | Credit | Objective, relative to final accuracy |
|---|---|---|---|
| SFT | off-policy (fixed text) | token-level (dense) | biased: likelihood of the reference text |
| RL with a verifiable reward | on-policy | sequence-level (sparse) | unbiased: final accuracy, given a correct verifier |
| OPD | on-policy | token-level (dense) | biased: agreement with the teacher |

The trade-off is between bias and density. RL's signal points at the right objective, but a single reward per completion makes credit assignment hard and the gradient noisy. SFT and OPD give a dense signal at every token, which is far easier to learn from, but toward a proxy. OPD keeps SFT's dense signal while removing its off-policy mismatch, and what it gives up relative to RL is exactly this bias.

The proxy and the real objective agree when the teacher is reliable, but they can come apart in several ways.

**The teacher is miscalibrated on the student's prefixes.** When the student samples a flawed prefix, the teacher has to score continuations of it. A teacher is well calibrated on its own distribution, but a wrong partial solution is out of distribution for it, so it may fluently continue the mistake, and the student learns to imitate that. The teacher's probabilities say what is *likely*, not what is *good*. More generally, OPD tends to fail when the student and teacher do not share compatible thinking patterns, or when the teacher offers no capability the student has not already seen {% include cite.html key="rethinkingopd" %}.

**Optimizing the proxy can hurt the real objective.** The teacher is itself an imperfect approximation of the true distribution, so a student that matches it too closely can inherit its errors. This is a distillation version of reward hacking, which has been called teacher hacking: in a controlled setup with an oracle, a teacher distilled from it, and a student distilled from the teacher, the student over-fits the teacher at the expense of the oracle. Teacher hacking appears when distilling from a fixed offline dataset, and generating data online, together with data diversity, mitigates it {% include cite.html key="teacherhacking" %}.

**The objective can be gamed through length.** Because the reward is summed over tokens, the length of a response itself moves the objective. This gives the student a lever, such as shortening or padding its answers, that has nothing to do with reasoning better.

On-policy sampling, the subject of this post, already addresses part of the second problem, since teacher hacking is driven by offline data. The other two remain, and the next section takes up the first.

## Correcting the teacher with a process reward model

<p class="callout"><strong>A note on this section.</strong> This is an idea I worked through but have not published or tested at scale, and I am not planning to pursue it further. If you find it useful, feel free to build on it, and I would be glad to hear how it goes.</p>

The tilted target is more than a formal device. It gives a cheap way to address the first of these problems, a teacher that is miscalibrated on the student's prefixes.

A process reward model supplies the missing notion of good. Let $$V(s,a)$$ be a PRM's estimate of the probability that the solution ends up correct after appending step $$a$$ to prefix $$s$$, for example a Monte Carlo estimate from completing the solution several times, as in Math-Shepherd {% include cite.html key="mathshepherd" %}. Setting $$r=\beta V$$ in the tilted target gives

$$
q(a\mid s)\;\propto\;p_T(a\mid s)\,e^{\beta V(s,a)},
$$

a teacher tilted toward steps that lead to correct answers. Minimizing the reverse KL to $$q$$ with the same REINFORCE machinery as before changes only the reward:

$$
R(a)=\log p_T(a\mid s)-\log\pi_\theta(a\mid s)+\beta\,V(s,a)-\log Z(s).
$$

The normalizer $$\log Z(s)$$ is unknown, and computing it would mean summing over every possible step. It does not need to be computed, however. It depends on the prefix but not on the sampled step, so it is the same for every sample in the group, and any baseline cancels it exactly. The estimator, the surrogate loss, and the leave-one-out baseline are all unchanged. The only addition is the term $$\beta V$$, so the correction comes almost for free.

It is not entirely free, though, and three costs are worth stating.

- **The PRM has to be good.** Any error in $$V$$ goes straight into the target. The correction can only be as reliable as the value estimate it adds.
- **$$\beta$$ needs tuning.** At $$\beta\to0$$ the method is ordinary OPD. As $$\beta$$ grows, the target moves further from the teacher and leans harder on the PRM, so any error in $$V$$ gets more weight.
- **The PRM scores completed steps.** $$V$$ is defined on a finished step, so the method works at step granularity. Unlike tokens, the set of possible steps cannot be enumerated, so the KL must be estimated by sampling candidate steps.

## Which direction to use

| | Forward KL $$\mathrm{KL}(p_T\Vert\pi_\theta)$$ | Reverse KL $$\mathrm{KL}(\pi_\theta\Vert p_T)$$ |
|---|---|---|
| Prefix $$s$$ sampled from | the student (on-policy) | the student (on-policy) |
| Next action $$a$$ sampled from | the teacher | the student |
| Gradient estimator | weighted maximum likelihood | REINFORCE (score function) |
| Behavior | mode-covering | mode-seeking |
| Variance | low | higher; needs a baseline |

In practice the two are often mixed, and the generalized KD objective of Agarwal et al. {% include cite.html key="agarwal2024" %} interpolates between them. For a reverse-KL implementation, the checklist is short: sample from the student, put the score function in explicitly, use a group or leave-one-out baseline, and check that the gradient is not close to zero before trusting a flat loss curve.
