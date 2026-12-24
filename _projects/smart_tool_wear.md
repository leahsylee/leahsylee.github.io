---
layout: page
title: "CNC Tool Wear Prediction from Machining Signals"
description: "Developed a <b>PyTorch regression model</b> to estimate cutting tool flank wear from force and torque measurements. Extracted 40 features per window from 10 kHz signals across 67 machining cycles. The model achieved <b>R² = 0.525</b> on 14 held-out cycles."
img: assets/img/smart_tool_wear_result.png
importance: 1
category: engineering
date_range: "Jan 2026 – May 2026"
start_date: 2026-01-01
end_date: "2026-05"
---

## Objective

Fixed replacement schedules can discard usable cutting tools or allow excessive wear to degrade surface finish. This study evaluated whether machining signals could estimate flank wear during milling. The experiments compared a multisensor model with a model using only cutting force and torque.

## Signal processing and model design

The force-and-torque model used three orthogonal force channels and spindle torque sampled at 10 kHz. A rolling root-mean-square threshold on axial force identified the cutting interval. Each interval was divided into 20 windows. Nine statistical features and the mean frequency of each channel produced **40 features per window**.

A PyTorch network with three hidden layers of 64, 32 and 16 neurons estimated flank wear averaged across the cutting edges. All windows from a given cycle remained in the same data split, preventing the model from training on portions of a test cycle.

| Dataset  | Machining cycles | Time windows |
| :------- | ---------------: | -----------: |
| Training |               53 |        1,060 |
| Test     |               14 |          280 |

## Results

The force-and-torque model achieved **R² = 0.525** on the test set. The largest measured wear value, approximately 0.40 mm, produced estimates of roughly 0.23–0.30 mm. Underestimation at this level limits the model’s usefulness for deciding when a tool requires replacement.

{% include figure.liquid loading="lazy" path="/assets/img/smart_tool_wear_result.png" alt="Training and test loss curves and predicted versus measured flank wear" %}
