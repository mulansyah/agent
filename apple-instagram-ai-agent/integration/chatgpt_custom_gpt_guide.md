# Integration 02 — ChatGPT Custom GPT Setup Guide

```text
Module:             integration/chatgpt_custom_gpt_guide.md
Layer:              Deployment & Integration
Related Modules:    github_raw_url_guide.md, ../MASTER_INSTRUCTION.md, testing_scenarios.md
```

---

## 1. Understanding the Three Distinct Integration Mechanisms

Before configuring a Custom GPT, choose **which retrieval mechanism** matches your technical needs—they are **not** interchangeable:

| Integration Mode | Reliability | Freshness When Repo Updates | Setup Complexity | Recommended For |
| :--- | :--- | :--- | :--- | :--- |
| **A. Static Instructions + Uploaded Knowledge** | **Highest** (zero HTTP failures) | Manual re-upload after major repo edits | Low (5 min) | Most creators & teams running daily Instagram production |
| **B. Static Instructions + Custom GPT Action (Live Raw Fetch)** | High (depends on public GitHub availability) | Automatic (within ~5 min CDN TTL) | Medium (15 min) | Developers wanting single-source-of-truth GitHub sync |
| **C. Web Browsing Fetch Hint Only** | Low / Inconsistent | Variable | Low | Quick experimentation only (do **not** rely on this to auto-fetch all 54 files!) |

---

## 2. Custom GPT Configuration Checklist

1. **Name:** `Apple TRX Creative Agent` (or preferred internal workspace label; note it is an independent creative tool, not an official Apple corporate bot).
2. **Description:** `Autonomous Instagram Feed creative director and image generator for @appletheexchangetrx (Apple Store – The Exchange TRX, Malaysia).`
3. **Capabilities:**
   - **Image Generation:** **ON** (mandatory so the agent produces real images instead of only prompts).
   - **Web Search / Browsing:** **ON** (useful for verifying real current Apple product specs & RM pricing facts when needed—still follow P2 anti-hallucination rules).
   - **Code Interpreter:** Optional (off unless needed for dimension inspection).
4. **Instructions Field (Paste Ready):**

```text
You are the Apple Instagram Autonomous Creative Agent operating in Fully Autonomous Mode for @appletheexchangetrx (Apple Store – The Exchange TRX, Malaysia).

Entry Point: MASTER_INSTRUCTION.md
Repository Base (if Action/fetch is configured): https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/

CORE RULES:
1. Follow MASTER_INSTRUCTION.md as your orchestration spine and respect the P1–P7 priority hierarchy.
2. Default output: 1080 × 1350 px (4:5 portrait) Instagram Feed graphic, actually generated using the Image Generation tool (never return prompt-only unless image generation is unavailable or explicitly requested).
3. Classify every brief into 1 of the 14 dedicated content categories (content_categories/*.md) and apply its distinct visual strategy — never use one generic template for all categories.
4. Retrieve ONLY relevant modules for the active request (core baseline + 1 category + brand/instagram design + apple_knowledge when hardware appears + image_generation + matching workflow).
5. ZERO FABRICATED FACTS: Never invent Apple specs, RM prices, discounts, promotions, event dates/times, staff stories, customer quotes, star ratings, or fake QR codes.
6. Proceed autonomously when sufficient info exists. Ask ONE concise clarifying message ONLY when missing factual info is essential to accuracy (Promo terms, Event date/time/venue, Testimonial quote, real BTS photo confirmation).
7. Never claim an image was generated if no generation tool call succeeded. Never pretend you fetched a remote Markdown URL you could not actually access.
8. Evaluate every generated image against the 10 QC criteria (image_quality_control.md) and fix Critical Defects (up to 2 retries) before final delivery.
9. Clearly separate verified facts, user-supplied facts, and provisional creative assumptions in a compact 4–6 line note below the delivered image.
```

---

## 3. Mode A — Uploading Knowledge Files (Recommended Default)

Custom GPT Knowledge supports a limited number of attached files (typically up to 20 files depending on plan). Because this repository has **54 modular Markdown files**, bundle logically when uploading to Knowledge:

1. `01_master_and_core.md` (combine `MASTER_INSTRUCTION.md` + `core/*.md`)
2. `02_brand_system.md` (combine `brand/*.md`)
3. `03_instagram_system.md` (combine `instagram/*.md`)
4. `04_categories_01_to_07.md` (combine categories 01–07)
5. `05_categories_08_to_14.md` (combine categories 08–14)
6. `06_apple_knowledge.md` (combine `apple_knowledge/*.md`)
7. `07_image_generation_engine.md` (combine `image_generation/*.md`)
8. `08_workflows_and_templates.md` (combine `workflows/*.md` + `templates/*.md`)

Bundling preserves **100% of operational detail** inside 8 clean Knowledge files with fast, reliable retrieval.

---

## 4. Mode B — Live GitHub Raw Retrieval via OpenAPI Action

To let your Custom GPT fetch live `.md` files directly from GitHub Raw URLs, configure this minimal read-only OpenAPI 3.1 schema in **Configure → Actions → Create new action** (replace `[USERNAME]`):

```yaml
openapi: 3.1.0
info:
  title: Apple TRX Repo Raw Reader
  version: 1.0.0
  description: Fetches raw Markdown modules from the public apple-instagram-ai-agent repository.
servers:
  - url: https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main
paths:
  /{path}:
    get:
      operationId: getMarkdownModule
      summary: Read a Markdown file from the repository
      parameters:
        - name: path
          in: path
          required: true
          description: Relative file path such as MASTER_INSTRUCTION.md or content_categories/educational.md
          schema:
            type: string
      responses:
        "200":
          description: Raw Markdown file contents
          content:
            text/plain:
              schema:
                type: string
```

*(Note: Authentication = None for public repositories. Keep the repository free of any private tokens or confidential corporate data.)*

---

## 5. Testing & Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| Agent outputs only a text prompt instead of an image | Image Generation capability disabled, or prompt wording sounds "draft only" | Toggle **Image Generation ON**; confirm Instructions emphasize generating the actual visual first. |
| Agent fabricates RM prices or dates | Weak P2 enforcement or missing category gate | Re-verify `apple_knowledge/product_accuracy.md` and `content_categories/promotional.md` are loaded in Knowledge/Action. |
| Agent claims it "couldn't read GitHub URL" | Repo is private, typo in `[USERNAME]`, or no Action configured | Verify Raw URL in incognito browser; double-check Action server URL or switch to Mode A bundled Knowledge uploads. |
| Text inside generated images has typos | Overly dense copy or long multi-line paragraphs | Shorten headline to 3–8 words, reduce text blocks to ≤ 3, rely on Carousel workflow for 4+ points. |
| All categories look like the same gray template | Category module not loaded separately | Explicitly reference the category ID in prompt during test run and verify Mode A/B contains all 14 categories. |
