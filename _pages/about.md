---
layout: default
title: about
permalink: /
# Avatar source: AniList character image for Kiyotaka Ayanokouji, https://anilist.co/character/123212
avatar: ayanokoji_avatar.png
announcements:
  scrollable: false
  limit: 4
---

<link rel="stylesheet" href="{{ '/assets/home/home.css' | relative_url | bust_file_cache }}">
<link rel="stylesheet" href="{{ '/assets/home/highlights.css' | relative_url | bust_file_cache }}">
<script defer src="{{ '/assets/home/demos.js' | relative_url | bust_file_cache }}" data-home="{{ '/' | relative_url }}" data-papers="{% for demo in site.data.demos %}{{ demo.citation }}:{{ demo.slug }} {% endfor %}"></script>

<div class="research-home">
  <section class="spotlight" aria-label="Featured research">
    <div class="intro">
      <div class="identity">
        <img src="{{ page.avatar | prepend: '/assets/img/' | relative_url }}" alt="" width="80" height="80">
        <div>
          <h1>{{ site.first_name }} {{ site.last_name }}</h1>
          <p>Ph.D. student · East China Normal University<br>Research intern · Shanghai AI Laboratory</p>
        </div>
      </div>
      <p class="headline">Building worlds<br>for <em>embodied AI.</em></p>
      <p class="mission">I build editable 3D scenes and generate data to train and evaluate vision-language agents.</p>
      <nav class="contacts" aria-label="Contact and profiles">
        <a href="mailto:{{ site.data.socials.email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email</a>
        <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Scholar</a>
        <a href="https://github.com/{{ site.data.socials.github_username }}"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a>
        <a href="{{ '/cv/' | relative_url }}"><i class="fa-regular fa-file-lines" aria-hidden="true"></i> CV</a>
      </nav>
    </div>
    {% for item in site.data.demos %}
      {% assign project = site.projects | where: 'slug', item.slug | first %}
      <input class="sr-only work-choice" type="radio" name="featured-work" id="pick-{{ project.slug }}" aria-controls="show-{{ project.slug }}" {% if forloop.first %}checked{% endif %}>
      <label class="work-label" for="pick-{{ project.slug }}">
        <span class="work-number" aria-hidden="true">0{{ forloop.index }}</span>
        <span>{{ project.title }}<small>{{ item.topic }}</small></span>
      </label>
      <article class="work-panel" id="show-{{ project.slug }}" aria-label="{{ project.title }}" tabindex="-1">
        <div class="work-meta"><span>Illustration</span><span>{{ item.venue }}</span></div>
        <div class="scene" role="group" aria-label="{{ project.title }} illustration">
          <button class="play-scene" type="button" hidden>Play</button>
          {% for step in item.steps %}
            {% assign step_id = item.slug | append: '-' | append: forloop.index %}
            {% assign initial = forloop.first %}
            {% if item.slug == 'muse' %}{% assign initial = forloop.last %}{% endif %}
            <input class="sr-only" type="radio" name="scene-{{ item.slug }}" id="{{ step_id }}" aria-describedby="{{ step_id }}-text" {% if initial %}checked{% endif %}>
            <label for="{{ step_id }}">{{ step.label }}</label>
            <img src="{{ step.image | prepend: '/assets/home/' | relative_url }}" alt="{{ step.alt | escape }}" {% if item.slug != 'muse' %}loading="lazy"{% elsif initial %}fetchpriority="high"{% endif %}>
          {% endfor %}
          {% if item.slug == 'jointedit3d' %}<span class="camera-turn" aria-hidden="true"></span>{% endif %}
          {% if item.slug == 'exemplar2vqa' %}<span class="cup-slide" aria-hidden="true"></span>{% endif %}
          {% if item.slug == 'muse' %}<span class="lamps" aria-hidden="true"></span>{% endif %}
        </div>
        <div class="work-caption">
          <h2>{{ project.title }}</h2>
          <a href="{{ project.img | relative_url }}" aria-label="View full-size {{ project.title }} method figure">Figure</a>
          <a href="{{ project.url | relative_url }}" aria-label="View {{ project.title }} project">Project <span aria-hidden="true">↗</span></a>
          <p aria-live="polite">{% for step in item.steps %}<span id="{{ item.slug }}-{{ forloop.index }}-text">{{ step.caption | escape }}</span>{% endfor %}</p>
        </div>
      </article>
    {% endfor %}
  </section>

  <section class="home-section" id="about">
    <h2>About me</h2>
    <p>I’m a Ph.D. student at <strong>East China Normal University</strong>, advised by <a href="https://tanxincs.github.io/">Prof. Xin Tan</a> in the <a href="https://dmcv-ecnu.github.io/">DMCV Lab</a>. I’m also a research intern at the Safe and Trustworthy AI Center, <a href="https://www.shlab.org.cn/">Shanghai AI Laboratory</a>. I received my B.Sc. in Computer Science and Technology from Chongqing University in 2026.</p>
    <p>My research focuses on <strong class="research-focus">data generation for embodied AI</strong>. I use simulation to generate spatial questions and answers, design benchmarks for physical reasoning, and study how agents learn from individual decisions in open worlds. I also curate <a href="{{ '/projects/awesome-ai2-thor/' | relative_url }}">awesome-ai2-thor</a>.</p>
  </section>

  <section class="home-section" id="news">
    <div class="section-heading">
      <h2>News</h2>
      <a href="{{ '/news/' | relative_url }}">All news <span aria-hidden="true">→</span></a>
    </div>
    {% include news.liquid limit=true %}
  </section>

  <section class="home-section" id="publications">
    <div class="section-heading">
      <h2>Selected publications</h2>
      <a href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">→</span></a>
    </div>
    {% include selected_papers.liquid %}
  </section>

  <section class="home-section" id="contact">
    <h2>Contact</h2>
    <p>I welcome collaborations on embodied data generation and simulation. Reach me at <a href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }}</a>.</p>
  </section>
</div>
