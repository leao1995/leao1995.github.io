---
date: 2025-03-15
revisions:
  - date: 2025-04-15
    note: Added a reference to Dr. GRPO.
cite_key: li2025grpo
title: "GRPO Is Textbook REINFORCE with a Monte Carlo Baseline"
description: Read the whole completion as one action and GRPO becomes the textbook policy gradient with a Monte Carlo estimate of the state value. Its three departures from the textbook each change the objective, and only some of those changes are harmful.
tags: [RL, post-training]
math: true
references:
  - key: grpo
    authors: Shao et al.
    title: "DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2402.03300
  - key: r1
    authors: DeepSeek-AI
    title: "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2501.12948
  - key: williams1992
    authors: Williams
    title: "Simple Statistical Gradient-Following Algorithms for Connectionist Reinforcement Learning"
    venue: Machine Learning 1992
    url: https://link.springer.com/article/10.1007/BF00992696
  - key: rloo
    authors: Ahmadian et al.
    title: "Back to Basics: Revisiting REINFORCE Style Optimization for Learning from Human Feedback in LLMs"
    venue: arXiv 2024
    url: https://arxiv.org/abs/2402.14740
  - key: drgrpo
    authors: Liu et al.
    title: "Understanding R1-Zero-Like Training: A Critical Perspective"
    venue: arXiv 2025
    url: https://arxiv.org/abs/2503.20783
---

GRPO, introduced in DeepSeekMath {% include cite.html key="grpo" %} and popularized by DeepSeek-R1 {% include cite.html key="r1" %}, is usually described as a variant of PPO that drops the value network. That description is accurate, but it hides how simple the method is. If you change one modeling choice, and treat the whole completion as a single action instead of a sequence of token-level actions, GRPO turns out to be the textbook policy gradient with a baseline. Seen this way, its advantage is the standard $$Q-V$$, its group mean is a Monte Carlo estimate of $$V$$, and the parts that are *not* textbook are exactly the parts that change what is being optimized.

## One completion, one action

The usual way to set up RL for a language model treats every generated token as an action, so a completion of a few hundred tokens is a long trajectory and credit has to be assigned across all of those steps. For reasoning tasks with a verifiable answer, however, the reward arrives only once, at the end, when the final answer is checked.

When the reward is a single number for the whole completion, there is little to gain from modeling the intermediate tokens as separate decisions. Instead, we can treat the prompt $$q$$ as the state and the entire completion $$o$$ as a single action. The problem becomes a one-step decision, a contextual bandit: see a question, produce an answer, receive a reward $$R(q,o)$$.

## The textbook pieces

In a one-step problem the standard RL quantities become simple.

**The action value is the expected reward.** With no future steps, the value of taking action $$o$$ in state $$q$$ is just the expected reward of that action:

$$
Q(q,o)=\mathbb{E}\big[R(q,o)\big].
$$

A single sampled reward $$R(q,o)$$ is an unbiased single-sample estimate of $$Q(q,o)$$, and with a deterministic verifier it equals $$Q$$ exactly.

**The state value is the average over the policy.** The value of the state is the expected reward when the action is drawn from the current policy:

$$
V(q)=\mathbb{E}_{o\sim\pi_\theta(\cdot\mid q)}\big[R(q,o)\big].
$$

**The advantage is the difference.** How much better an action is than the policy's average is

$$
A(q,o)=Q(q,o)-V(q).
$$

The policy gradient with a baseline, REINFORCE {% include cite.html key="williams1992" %}, then pushes up the log-probability of each action in proportion to its advantage:

$$
\nabla_\theta J=\mathbb{E}_{o\sim\pi_\theta}\big[A(q,o)\,\nabla_\theta\log\pi_\theta(o\mid q)\big].
$$

## Where GRPO fits

GRPO samples a group of $$G$$ completions $$o_1,\dots,o_G$$ for the same question and scores each one. In the one-step view, these are $$G$$ Monte Carlo samples of actions from the current policy in state $$q$$. Their mean reward,

$$
\bar R=\frac1G\sum_{j=1}^{G}R(q,o_j),
$$

is therefore a Monte Carlo estimate of the state value $$V(q)$$. Subtracting it from each sample's reward gives

$$
R(q,o_i)-\bar R\;\approx\;Q(q,o_i)-V(q)=A(q,o_i),
$$

the textbook advantage. Nothing about this step is new: it is the oldest variance-reduction trick in policy gradients, a baseline equal to the expected return. What GRPO adds is a cheap way to estimate that baseline. Instead of training a value network, as PPO does, it estimates $$V(q)$$ from the group itself, which is precisely why GRPO needs no critic.

Every token in completion $$o_i$$ then receives the same advantage. This also follows from the one-step view: because $$\log\pi_\theta(o\mid q)$$ is a sum of per-token log-probabilities, the gradient of the whole completion's log-probability is a sum of per-token gradients, so a single advantage for the completion is shared by all of its tokens.

## The three departures from the textbook

The actual GRPO advantage is not quite $$R-\bar R$$. It is

$$
\hat A_i=\frac{R(q,o_i)-\operatorname{mean}(R)}{\operatorname{std}(R)},
$$

and the per-sequence loss is averaged over the completion's tokens. These depart from the textbook estimator in three ways, and each changes the gradient.

### Departure 1: the baseline includes the sample

The group mean $$\bar R$$ includes $$R(q,o_i)$$ itself. A baseline must not depend on the action it is applied to, otherwise it is correlated with that action's reward and shifts the gradient. Including the sample in its own baseline creates exactly this dependence, which slightly biases the estimate.

The fix is a leave-one-out baseline: estimate the value for sample $$i$$ from the *other* $$G-1$$ samples,

$$
b_i=\frac{1}{G-1}\sum_{j\neq i}R(q,o_j).
$$

Because $$b_i$$ no longer depends on $$o_i$$, it is a valid baseline and the gradient is unbiased. This is the REINFORCE Leave-One-Out estimator, RLOO, an older idea that was revisited for language models at about the same time GRPO appeared {% include cite.html key="rloo" %}. That paper also argues for the one-step view taken here, modeling the entire generation as a single action. The difference between the two baselines is a factor of $$G/(G-1)$$ in the advantage, which is small for large groups but not zero.

### Departure 2: normalizing by the group's standard deviation

Dividing by $$\operatorname{std}(R)$$ whitens the advantages. Whitening is a common trick for stable training, but in the textbook form it is applied across a whole batch, and here it is applied *per question*. That changes how much each question contributes to the update.

If every completion for a question gets the same reward, all correct or all wrong, every advantage is zero, with or without normalization, so the question contributes nothing. The bias appears for questions that are *almost* saturated, where only one or two completions differ from the rest. Without normalization, such a question contributes little, because the group mean sits close to the common reward and the advantages are small. This is the true gradient of the expected reward, and it naturally puts the most weight on questions the policy solves about half the time. Dividing by the standard deviation changes that. The standard deviation is smallest for near-saturated questions and largest for questions solved half the time, so dividing by it scales up near-saturated questions the most. With eight samples, for example, it multiplies the advantages of a question solved once by about 3, but those of a question solved four times by only 2. The update is then no longer the gradient of the expected reward. It flattens the natural weighting, giving questions that are almost always or almost never solved more weight than the true objective does. This is not necessarily harmful: a question solved only once in eight carries a rare learning signal, and amplifying it can help the policy learn hard problems. The point is that it is a choice, a different objective from the one the textbook gradient optimizes, rather than a neutral rescaling.

### Departure 3: normalizing by completion length

The third departure sits in the loss rather than the advantage. Averaging a completion's loss over its own tokens divides each sequence's contribution by its length, so for a correct answer a shorter completion gets a larger per-token update, and for an incorrect one a longer completion is penalized less. This pushes correct answers to be short and lets incorrect answers grow long. Like the standard-deviation term, it is a normalization that departs from the textbook objective, and removing it restores a gradient that treats every token of every completion equally. Liu et al. {% include cite.html key="drgrpo" %} analyze both normalizations in detail, calling them question-level difficulty bias and response-level length bias, and propose Dr. GRPO, which removes both.

## Summary

Read with the whole completion as one action, GRPO is the textbook policy gradient: the reward estimates $$Q$$, the group mean is a Monte Carlo estimate of $$V$$, and their difference is the standard advantage. This view explains what the method gets right, namely a critic-free estimate of the baseline, and it also locates precisely where it departs from the textbook. A baseline that includes the sample adds a small bias that leave-one-out removes. Per-question standard-deviation normalization reweights questions by difficulty, which is a different objective rather than a mistake, and may even help on hard problems. Per-sequence length normalization reweights completions by length in a way that lets incorrect answers grow long. Dropping all three recovers the unbiased textbook estimator, but whether that trains a better model is an empirical question for the second departure in particular.
