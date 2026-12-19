---
layout: page
permalink: /publications/
title: publications
description: embodied data generation, 3D scene authoring, spatial understanding, and safety benchmarks
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<link rel="stylesheet" href="{{ '/assets/home/highlights.css' | relative_url | bust_file_cache }}">
<script defer src="{{ '/assets/home/demos.js' | relative_url | bust_file_cache }}" data-home="{{ '/' | relative_url }}" data-papers="{% for demo in site.data.demos %}{{ demo.citation }}:{{ demo.slug }} {% endfor %}"></script>

Preprints are marked **arXiv**. PDF links may point to earlier preprints whose author lists differ from the accepted versions.

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>
