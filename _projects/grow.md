---
layout: page
title: GROW
permalink: /projects/grow/
description: Learning from individual decisions in long interactions with open worlds.
img: assets/img/publication_preview/grow.png
importance: 3
category: research
---

**Accepted to ICLR 2027**

When a vision-language agent acts in an open world, a single task can involve many observations and actions. Training on the entire interaction makes it hard to identify which decisions helped the agent reach its goal.

**GROW** adapts Group Relative Policy Optimization (GRPO) to compare individual state-action pairs. It assigns credit to earlier actions by discounting the final reward over time, so each training example needs only the context for one decision.

In the [four-step illustration]({{ '/' | relative_url }}#show-grow), a terminal reward of 1 and an illustrative discount of 0.8 give step rewards of **0.512, 0.64, 0.8, and 1**. A failed attempt yields four zeros. These are rewards, not advantages: GROW normalizes step rewards across all attempts in the same rollout group to obtain the advantages used for training.

{% include figure.liquid path=page.img zoomable=true alt="GROW compares individual state-action pairs rather than entire trajectories" %}

_Figure 2 from the [GROW preprint](https://arxiv.org/abs/2605.20246v2), Wu et al. The preprint predates the accepted author list._

[Preprint PDF](https://arxiv.org/pdf/2605.20246) · [Publication details]({{ '/publications/' | relative_url }}#wu2027grow)
