---
layout: page
title: JointEdit3D
permalink: /projects/jointedit3d/
description: Reference-guided 3D scene editing with paired RGB-geometry data.
img: assets/img/publication_preview/jointedit3d.png
importance: 2
category: research
---

**Accepted to ICLR 2027**

**JointEdit3D** performs feed-forward 3D scene editing in a unified RGB-geometry latent space. Given a source video and a single edited reference frame, it generates edited RGB views and 3D geometry while preserving unedited scene content.

In the illustration, replacing an armchair with a wider sofa changes what the camera can see behind it. Only one edited RGB frame is supplied. The model must infer the geometry and the other edited views together. Its **SceneAnchor** branch uses the original video to keep the rest of the room consistent.

The work introduces **SceneEdit3D-15K**, a paired scene-editing dataset with renderer-provided 3D annotations, and **SceneEdit3D-Bench** for standardized evaluation.

**Release status:** SceneEdit3D-15K is publicly available. See the repository for implementation and model updates.

[Interactive illustration]({{ '/' | relative_url }}#show-jointedit3d) · [Paper](https://arxiv.org/abs/2606.13345) · [Project website](https://xinnan-zhu.github.io/JointEdit3D-Page/) · [Repository](https://github.com/xinnan-zhu/JointEdit3D) · [Dataset](https://huggingface.co/datasets/koalaccc/SceneEdit3D-15K)
