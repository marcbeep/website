---
layout: default
title: Home
---

<div class="home">

<div class="home-hero animate-in">
  <h1>Wagwan</h1>
  <p class="home-intro">I'm a Product Engineer from Trinidad and Tobago, based in London. Here's my <a href="{{ '/assets/cv/marc-beepath-cv.pdf' | relative_url }}">CV</a>.</p>
  <p class="home-intro">Aside from work, I enjoy building <a href="/projects">projects</a> that interest me, <a href="/writings">writing</a> on practical philosophy, and making short <a href="/films">films</a>.</p>
</div>

<figure class="home-photo image-frame animate-in" style="--delay: 80ms;">
  <img src="{{ '/assets/index/hero/2026.jpeg' | relative_url }}" alt="Hiking in the French Alps, 2026">
  <figcaption class="image-caption">Hiking in the French Alps, 2026</figcaption>
</figure>

<div class="latest-grid">
  {% assign latest_project = site.projects | sort: "date" | last %}
  {% if latest_project %}
  <a href="{{ latest_project.url }}" class="latest-card animate-in" style="--delay: 160ms;">
    <div class="latest-card-top">
      <span class="latest-label">Latest Project</span>
      <span class="latest-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
    </div>
    <div>
      <p class="latest-title">{{ latest_project.title | truncate: 40 }}</p>
      {% if latest_project.date %}<p class="latest-date">{{ latest_project.date | date: "%b %Y" }}</p>{% endif %}
    </div>
  </a>
  {% else %}
  <div class="latest-card animate-in" style="--delay: 160ms;">
    <div class="latest-card-top">
      <span class="latest-label">Latest Project</span>
      <span class="latest-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
    </div>
    <div>
      <p class="latest-title">Coming soon</p>
    </div>
  </div>
  {% endif %}

  {% assign latest_post = site.categories.writings | first %}
  {% if latest_post %}
  <a href="{{ latest_post.url }}" class="latest-card animate-in" style="--delay: 240ms;">
    <div class="latest-card-top">
      <span class="latest-label">Latest Writing</span>
      <span class="latest-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
    </div>
    <div>
      <p class="latest-title">{{ latest_post.title | truncate: 40 }}</p>
      <p class="latest-date">{{ latest_post.date | date: "%b %Y" }}</p>
    </div>
  </a>
  {% else %}
  <div class="latest-card animate-in" style="--delay: 240ms;">
    <div class="latest-card-top">
      <span class="latest-label">Latest Writing</span>
      <span class="latest-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
    </div>
    <div>
      <p class="latest-title">Coming soon</p>
    </div>
  </div>
  {% endif %}

  {% assign yt = site.data.latest_film %}
  {% if yt.id %}
  <a href="{{ yt.url }}" target="_blank" rel="noopener noreferrer" class="latest-card animate-in" style="--delay: 320ms;">
    <div class="latest-card-top">
      <span class="latest-label">Latest Film</span>
      <span class="latest-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
    </div>
    <div>
      <p class="latest-title">{{ yt.title | truncate: 40 }}</p>
      {% if yt.published_at %}<p class="latest-date">{{ yt.published_at | date: "%b %Y" }}</p>{% endif %}
    </div>
  </a>
  {% else %}
  <a href="https://youtube.com/@marcbeep" target="_blank" rel="noopener noreferrer" class="latest-card animate-in" style="--delay: 320ms;">
    <div class="latest-card-top">
      <span class="latest-label">Latest Film</span>
      <span class="latest-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></span>
    </div>
    <div>
      <p class="latest-title">YouTube</p>
    </div>
  </a>
  {% endif %}
</div>

<h2 class="section-label animate-in" style="--delay: 360ms;">Stuff I've done</h2>
<div class="timeline">
  <div class="timeline-row animate-in" style="--delay: 400ms;">
    <span class="timeline-date">2025</span>
    <p class="timeline-content">Product Engineer at <a href="https://liveflow.com">LiveFlow</a></p>
  </div>
  <div class="timeline-row animate-in" style="--delay: 440ms;">
    <span class="timeline-date">2024</span>
    <p class="timeline-content">Software Engineer at <a href="https://ultamation.com">Ultamation</a> &middot; MSc Advanced Computer Science</p>
  </div>
  <div class="timeline-row animate-in" style="--delay: 480ms;">
    <span class="timeline-date">2024</span>
    <p class="timeline-content">Graduated BSc Computer Science, University of Liverpool</p>
  </div>
  <div class="timeline-row animate-in" style="--delay: 520ms;">
    <span class="timeline-date">2023</span>
    <p class="timeline-content">Software Engineering Intern at <a href="https://octopus.energy">Octopus Energy</a></p>
  </div>
  <div class="timeline-row animate-in" style="--delay: 560ms;">
    <span class="timeline-date">2023</span>
    <p class="timeline-content">Founded <a href="/wildroutes">Wildroutes</a> &middot; Won Design Your Future startup competition</p>
  </div>
  <div class="timeline-row animate-in" style="--delay: 600ms;">
    <span class="timeline-date">2021</span>
    <p class="timeline-content">Directed <a href="/goodbyeforever">Goodbye Forever</a> and <a href="/wrecked">Wrecked</a> (T&amp;T Film Festival selection)</p>
  </div>
  <div class="timeline-row animate-in" style="--delay: 640ms;">
    <span class="timeline-date">2020</span>
    <p class="timeline-content">National scholarship for Computer Science &middot; Duke of Edinburgh Gold</p>
  </div>
</div>

<h2 class="section-label animate-in" style="--delay: 680ms;">Folks I've worked with</h2>
<div class="recs animate-in" style="--delay: 720ms;">
  <div class="recs-track" id="recs-track">
    {% for rec in site.data.recommendations %}
    <div class="recs-slide">
      <div class="rec-card">
        <div class="rec-head">
          <div class="rec-person">
            <img class="rec-avatar" src="https://api.dicebear.com/9.x/notionists/svg?seed={{ rec.name | uri_escape }}" alt="">
            <div>
              <p class="rec-name">{{ rec.name }}</p>
              <p class="rec-role">{{ rec.role }} &middot; {{ rec.company }}</p>
            </div>
          </div>
          <a href="{{ rec.linkedin }}" target="_blank" rel="noopener noreferrer" class="rec-linkedin" aria-label="{{ rec.name }} on LinkedIn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></a>
        </div>
        <p class="rec-quote"><span class="rec-quote-mark">&ldquo;</span>{{ rec.quote }}</p>
        <p class="rec-date">{{ rec.date | date: "%b %Y" }}</p>
      </div>
    </div>
    {% endfor %}
  </div>

  <div class="recs-controls">
    <button class="recs-btn" id="recs-prev" aria-label="Previous recommendation"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg></button>
    <div class="recs-dots" id="recs-dots"></div>
    <button class="recs-btn" id="recs-next" aria-label="Next recommendation"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></button>
  </div>
</div>

</div>

<script src="{{ '/assets/js/home.js' | relative_url }}"></script>
