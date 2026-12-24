---
layout: page
title: "Somansa — Research Intern"
description: "Built a <b>Python document processing pipeline</b> and a retrieval-augmented question answering system for technical manuals. Compared language models, embedding models and document segmentation strategies against reference answers."
importance: 2
category: engineering
date_range: "Jun 2025 – Aug 2025"
start_date: 2025-06-01
end_date: "2025-08"
---

## Document processing

Technical manuals contain tables, multicolumn layouts and sentences that span page boundaries. Direct text extraction can separate a procedure from its prerequisites or insert repeated headers into the text retrieved for a query.

The preprocessing pipeline converted PDF and HTML documents into Markdown, removed repeated headers, rejoined sentences split across pages and preserved section hierarchy. Complex tables were flagged for manual review when conversion altered their structure.

## Retrieval and evaluation

The system indexed document segments using vector embeddings. For each question, it retrieved relevant passages and supplied them to a language model as context for the answer.

A reference set of questions and verified answers supported comparisons across embedding models, language models, segment lengths and overlap settings. Retrieval relevance was evaluated separately from answer accuracy and completeness to distinguish missing source material from errors in generation.

The final evaluation compared model configurations and documented recurring extraction and retrieval errors. Findings and configuration recommendations were presented to company leadership.
