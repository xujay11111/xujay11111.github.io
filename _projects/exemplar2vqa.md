---
layout: page
title: Exemplar2VQA
permalink: /projects/exemplar2vqa/
description: Exemplar-driven spatial question-answer data generation via multi-agent coding.
img: assets/img/publication_preview/exemplar2vqa.png
importance: 4
category: research
---

**Accepted to NeurIPS 2026 · [CCF-A](https://www.ccf.org.cn/Academic_Evaluation/AI/)**

**Exemplar2VQA** generates spatial visual question-answer data in simulated 3D environments. Collaborative agents turn QA exemplars into executable programs, using geometric utilities and simulator feedback to compute grounded answers.

The camera generation track collects observations and object metadata. The QA generation track turns a sample question into a program, checks its logic, and runs it on different scenes.

In the [tabletop illustration]({{ '/' | relative_url }}#show-exemplar2vqa), the question is “Which is closer to the cup?” The cup starts 34 cm from the books and 65 cm from the plant, measured between centers on the tabletop. Moving the cup reverses those distances. The same calculation now produces a different answer, without asking a language model to estimate distances from pixels.

[Paper](https://arxiv.org/abs/2609.37655) · [Code](https://github.com/yingjiayu12/Exemplar2VQA) · [Publication details]({{ '/publications/' | relative_url }}#ying2026exemplar2vqa)

The preview figure is from the [Exemplar2VQA repository](https://github.com/yingjiayu12/Exemplar2VQA/blob/main/docs/assets/pipeline_track2.png), by Jiayu Ying and collaborators, reused under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
