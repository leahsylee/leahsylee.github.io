---
layout: page
title: "Mobile Climbing Robot for Automated Surface Inspection"
description: "Developing a climbing robot to extend tactile inspection beyond the reach of a fixed robot arm. Designed the vacuum valves, guide rails, compression-spring suspension and drive sprockets in Onshape."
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

A fixed robot arm limits how far GelBelt can scan in one pass. The mobile platform carries the sensor on a compression-spring suspension while two chains move suction cups along the surface. I designed the suspension and the drive sprockets, which run on two bearings each to resist bending from chain tension.

I also designed the magnetic valves. They apply vacuum as each cup makes contact and release it before the cup lifts off, with no wiring on the moving chain.

## Guide rail design

On vertical surfaces, the robot's weight deformed the chain, so incoming cups sealed poorly and leaked. I added guide rails along the cup path to hold the valves in line. I shaped the rail to match the speed of each incoming cup to the cups already attached, so its lip does not fold on contact.

<div class="row justify-content-center align-items-center">
  <div class="col-8 col-md-3">
    {% include figure.liquid loading="lazy" path="/assets/img/climbing-chain-deformation.png" class="d-block mx-auto img-fluid" alt="Photo of the robot on a vertical surface with its drive chain bowed away from the undeformed path" %}
  </div>
  <div class="col-12 col-md-9">
    {% include figure.liquid loading="lazy" path="/assets/img/climbing-guide-rails.png" class="d-block mx-auto img-fluid" alt="CAD views of the valve and the guide rail, with arrows marking where the valve tilted" %}
  </div>
</div>
<div class="caption">(A) Chain deformation on a vertical surface. (B) Valve and guide rail design, showing the tilt found in testing.</div>

Full-system tests showed the valves tilting where they had no upper support, so I redesigned them and added an upper rail. My teammates tested and refined the rails and valves in Fall 2026.
