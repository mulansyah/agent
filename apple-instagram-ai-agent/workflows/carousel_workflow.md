# Workflow 02 — Carousel Workflow

```text
Module:             workflows/carousel_workflow.md
Layer:              Execution Workflows
Best For:           Multi-step Educational guides, Tips (4+ items), Storytelling sequences, Quiz + Reveal
Related Modules:    ../instagram/visual_consistency.md, ../instagram/feed_dimensions.md
```

---

## 1. When to Use

Trigger a carousel when:
- The user explicitly asks for `"carousel"`, `"slides"`, `"multi-slide"`, or `"swipe post"`.
- Content contains **4+ sequential steps, tips, or items** that would look cramped and unreadable on one single `4:5` image.
- A **Quiz + Answer Reveal** needs separate slides so Slide 1 doesn't spoil the answer.

---

## 2. Recommended Slide Architecture (3–7 Slides Optimal)

| Slide # | Role | Copy Budget | Layout Cue |
| :--- | :--- | :--- | :--- |
| **Slide 1** | **Cover / Hook** | Bold short title + crisp subline (optional quiet `Swipe →`) | High stopping power; must work standalone in main feed. |
| **Slides 2..(N-1)** | **Content Slides** | 1 single lesson/point/chapter per slide (12–28 words max) | Locked baseline, consistent surface polarity, consistent `02 / 05` index. |
| **Slide N** | **Takeaway / Closing** | 1-sentence recap + calm non-pushy prompt (`Save for later`) + `@appletheexchangetrx` | Quiet visual closure echoing Slide 1's aesthetic. |

---

## 3. Consistency Lock Sheet (Define Before Generating Slide 1)

Write an internal lock sheet so every slide belongs to one unified deck:

```text
SLIDE COUNT:        [e.g., 5 slides]
ASPECT RATIO:       4:5 Portrait (1080 × 1350 px) on EVERY slide
BACKGROUND:         [Single fixed hex & texture, e.g., Matte Alabaster #F5F5F7]
PRIMARY / ACCENT:   [Obsidian #1D1D1F + Precision Blue #0071E3]
TITLE ALIGNMENT:    [Left-aligned at fixed top safe zone y=110]
COUNTER POSITION:   [Bottom-right subtle "02 / 05" — keep top-right clear for Instagram's 1/5 pill!]
TYPOGRAPHY FEEL:    [Consistent clean neo-grotesque sans-serif across all slides]
VISUAL STYLE:       [Locked lighting direction & surface materiality]
```

---

## 4. Generation Execution Protocol

- First output the crisp compact **slide-by-slide outline** (1 line per slide) so the narrative structure is visible.
- Immediately generate **Slide 1** (and generate subsequent slides sequentially within session capability/user confirmation if rate limits apply—never pretend ungenerated slides were created!).
- Carry the **exact same Consistency Lock** description verbatim into every subsequent slide prompt to minimize style drift.
