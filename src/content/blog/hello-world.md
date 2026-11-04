---
title: "Hello, world: my first post"
description: "Why I started this blog and what I plan to write about."
date: 2026-11-03
tags: ["meta", "ai"]
categories: ["Notes"]
---

I am a CS student at FAST NUCES Peshawar, and I spend most of my time on machine learning, NLP and agentic AI systems. This blog is where I write down what I build and learn.

## What to expect

Posts here will cover:

- Notes from projects, such as RAG pipelines and Transformer implementations.
- Things I got wrong and how I fixed them.
- Short explanations of ideas I wish someone had explained to me earlier.

## How the blog works

Posts are Markdown files in `src/content/blog/`. Code blocks are highlighted:

```python
def attention(q, k, v):
    scores = q @ k.transpose(-2, -1) / k.shape[-1] ** 0.5
    return scores.softmax(dim=-1) @ v
```

### Subscribing

You can follow along with the [RSS feed](/rss.xml).
