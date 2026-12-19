---
layout: page
title: TSHA
permalink: /projects/tsha/
description: Multimodal question-answer benchmarks for indoor safety hazard assessment.
img: assets/img/publication_preview/tsha.png
importance: 5
category: research
---

**Review status:** Major revision at _IEEE Transactions on Image Processing_ (TIP).

**TSHA** benchmarks vision-language models on trustworthy indoor safety hazard assessment. Its question-answer data spans images, videos, and panoramas, covering 12 parent hazard groups and 64 fine-grained hazard types.

The benchmark includes 66,668 validated QA pairs. Yes/no questions test whether a hazard is present, multiple-choice questions test discrimination between alternatives, and open-ended questions ask for visible evidence and possible consequences.

In the [kitchen illustration]({{ '/' | relative_url }}#show-tsha), a puddle creates a slipping risk and a cloth next to a lit burner could catch fire. The distinction matters: the cloth is near a flame, but the image does not show it burning.

[Paper](https://arxiv.org/abs/2603.29759) · [Publication details]({{ '/publications/' | relative_url }}#yu2026tsha)
