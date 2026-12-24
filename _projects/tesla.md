---
layout: page
title: "Tesla Optimus — Technical Program Manager Intern"
description: "Conducted <b>56 production trials</b> and led failure investigations with interdisciplinary teams. Built a trial tracking tool that reduced manual actions from <b>63 to 15</b> in a ten-record simulation. The team adopted it for routine reviews."
img: assets/img/tesla-fremont.webp
thumbnail_class: tesla-photo
importance: 1
category: industry
date_range: "Aug 2026 – Dec 2026"
start_date: 2026-08-01
end_date: "2026-12"
---

## 1. Design changes and production trials

I conducted **56 production trials** to evaluate design changes for Optimus. Revisions might affect the fit between adjacent components, or require spec or production fixture changes. Therefore, I worked with interdisciplinary teams to test revisions in coordination and defined a trial matrix specifying the combination of revisions for each build.

I led reviews with different teams to evaluate trial data, and determine root cause and action items in the case of trial failure.

## 2. Trial tracking and automation

To review a single trial, engineers had to look up each build and copy identifiers between 8 different record systems. I proposed and built a tool that retrieves the build history, trial status, and test results from a single trial ID.

The first version ran on a local server and used the credentials already available on each engineer’s computer to query the company database for live trial data.

I held review sessions with engineers on the team and collected structured feedback on the trial review process. After revising the tool, I deployed it to a team server so engineers could access it without a local installation and share trial data. The team adopted it for routine reviews.

In a simulation with **ten records**, the original process required at least 33 lookups and 30 repeated entries. The tool required ten ID entries and five clicks, reducing manual actions by **76%**.

{% include figure.liquid loading="lazy" path="/assets/img/figures/trial-tracking.svg" class="experience-chart" alt="A simulated ten-record review required 63 manual actions before automation and 15 afterward, a 76% reduction." %}
