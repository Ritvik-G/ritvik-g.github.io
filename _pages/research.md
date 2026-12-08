---
layout: page
title: research
permalink: /research/
description: Graceful fallback and evaluation-gated self-improvement in agentic systems
nav: true
nav_order: 1
---

LLM-based agents often respond to failure by replanning from scratch, or by reporting success they have not verified. I study how they can instead **detect, localize, and recover** from failure. The program has three parts.

## Orchestration: how agents compose

[**DYNO**]({{ '/publications/#garimella2026dyno' | relative_url }}) is a dynamic neurosymbolic orchestrator that plans, executes, evaluates, and refines workflows across heterogeneous agents. It received the Best Paper Award at the AAAI 2026 LaMAS Workshop. [**KiMO**]({{ '/publications/#garimella2026kimo' | relative_url }}) is a knowledge-infused multi-agent orchestrator.

## Evaluation: where agents fail

[**SAAG**]({{ '/publications/#garimella2026saag' | relative_url }}) and [**RGFC**]({{ '/publications/#garimella2026rgfc' | relative_url }}) decompose the assessment of agents and function calling into stages, so that a failure can be traced to its source. [**In-Situ Eval**]({{ '/publications/#garimella2026situ' | relative_url }}) supports real-time, customizable benchmarking of retrieval-augmented generation.

## Improvement: closing the loop

I connect evaluation to repair through post-training (RLHF, RLVR, DPO) and knowledge-graph-grounded correction, building on work on [cognitive fatigue]({{ '/publications/#marwah2026cognitive' | relative_url }}) and [post-training]({{ '/publications/#garimella2026fatigue' | relative_url }}) in autoregressive transformers.

## Where this is going

I am extending this program to neurosymbolic procedural graphs with typed contracts and resource-aware edge-to-cloud fallback. Current projects include **n²Brain**, a training-free navigation agent that calls an LLM only when evidence of disruption accumulates, and **MR-Bench**, an ontology-constrained deductive pipeline.
