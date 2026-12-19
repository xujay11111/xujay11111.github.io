---
layout: page
title: OSH-Splat
permalink: /projects/oshsplat/
description: Finding objects and their parts in a 3D scene using text queries.
img: assets/img/publication_preview/oshsplat.png
importance: 6
category: research
---

**Published in _The Visual Computer_, 2025**

“Chair” and “seat cushion” refer to the same region of a room, but they should select different sets of 3D points. **OSH-Splat** captures the difference by learning language features for whole objects, parts, and subparts. A scene-specific encoder compresses these features for storage on 3D Gaussians.

Instead of applying one similarity threshold to every phrase, OSH-Splat optimizes a separating hyperplane for each text query. The boundary lies in semantic feature space, not in the physical room.

[Interactive illustration]({{ '/' | relative_url }}#show-oshsplat) · [Paper](https://doi.org/10.1007/s00371-025-04091-5) · [Publication details]({{ '/publications/' | relative_url }}#xu2025oshsplat)
