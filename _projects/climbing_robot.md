---
layout: page
title: "Mobile Climbing Robot for Automated Surface Inspection"
description: "Developing a climbing robot to extend tactile inspection beyond the reach of a fixed robot arm. Designed the chain drive, suction system and spring suspension in Onshape to carry the GelBelt tactile sensor."
img: assets/img/climbing_bot_normal_testing.jpg
importance: 1
category: research
date_range: "Aug 2025 – Present"
start_date: 2025-08-01
end_date: "present"
reports:
  - Fall 2026
  - Summer 2026
  - Spring 2026
  - Fall 2025
---

**Novel Mobile Robots Lab, UIUC**<br>Undergraduate Researcher · Prof.&nbsp;Justin&nbsp;Yim

<details class="progress-reports">
  <summary>Progress reports</summary>
  <ul>
    {% for term in page.reports %}
      {% assign filename = term | slugify | prepend: 'climbing-robot-' | append: '.pdf' %}
      <li><a href="{{ filename | prepend: '/assets/pdf/climbing-robot/' | relative_url }}" download="{{ filename }}">{{ term }} <span>Download PDF</span></a></li>
    {% endfor %}
  </ul>
</details>

## Drive and suspension

A fixed robot arm limits how far GelBelt can scan in one pass. The mobile platform carries the sensor on a spring suspension while two chains move suction cups along the surface. Magnetic valves apply vacuum as each cup makes contact and release it before the cup lifts off.

## Valve guide design

Slack along the straight sections of the chain allowed the valves to tilt and bind against the lower rail. The guides were redesigned to support each valve from above and below. Each of the 24 valves now rides on two nonmagnetic bearings to reduce friction without disrupting magnetic switching.

{% include figure.liquid loading="lazy" path="/assets/img/climbing-valve-guides.png" class="d-block mx-auto" max-width="540px" caption="(A) Lower guide only. (B) Upper and lower guides." alt="CAD views of a tilted suction cup with a single guide and an upright cup supported by two guides" %}

The two bearings follow different paths around the sprockets. To keep each cup flat against the surface in either direction of travel, I simulated both paths and used their outer boundary to model the rails in Onshape.
