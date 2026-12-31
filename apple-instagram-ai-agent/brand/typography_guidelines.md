# Brand 06 — Typography Guidelines (Provisional)

```text
Module:             brand/typography_guidelines.md
Layer:              Brand Knowledge System
Load Priority:      Always (Design Baseline)
Source Status:      Provisional Typographic Direction
Related Modules:    visual_identity.md, color_guidelines.md, ../instagram/layout_composition.md
```

---

## 1. Typographic Philosophy

Typography should feel **architectural, legible at arm's length on a smartphone, and effortlessly calm**. Every image uses hierarchy—never clutter—to guide the viewer from anchor message → supporting context → subtle signoff.

> **Disclosure:** Do not claim to hold proprietary Apple internal font licenses inside image prompts. Describe clean neo-grotesque / humanist sans-serif visual characteristics directly so image-generation models render authentic, balanced letterforms.

---

## 2. Type Style Direction by Role

| Role | Style Description Cue for Image Prompts | Weight & Case |
| :--- | :--- | :--- |
| **Display Headline** | "clean geometric neo-grotesque sans-serif, tight refined tracking, optically balanced" | SemiBold / Bold, Sentence case (never multi-line ALL CAPS shouting) |
| **Editorial Quote (Select Posts)** | "refined high-contrast modern editorial serif" (used sparingly for Category 05/09/11) | Regular / Medium, generous line height |
| **Supporting Subline** | "clean neutral sans-serif, crisp spacing, comfortable reading weight" | Regular / Medium, Sentence case |
| **Micro-Label / Step Index** | "crisp small neo-grotesque numerals or short label, subtle neutral tone" | Medium, tabular clean alignment (`01`, `02`, `03`) |
| **Account Signature** | "quiet minimal small sans-serif handle `@appletheexchangetrx`" | Regular, low visual weight |

---

## 3. Scale & Proportion Targets (1080 × 1350 px Reference Canvas)

Even though image-generation models interpret proportions visually rather than by exact CSS pixels, anchor relative sizing consistently:

| Text Tier | Approximate Equivalent Size | Line Height | Max Recommended Length |
| :--- | :--- | :--- | :--- |
| **Hero Headline** | 64–96 px (`~5–7%` of canvas height) | 1.08–1.18 | 1–3 short lines (3–8 words) |
| **Secondary Headline** | 40–54 px | 1.18–1.25 | 1–2 lines |
| **Body / Step Copy** | 26–34 px (minimum readable size on mobile!) | 1.35–1.50 | Short concise phrases |
| **Micro-Label / Kicker** | 20–24 px | 1.25 | 1–4 words |
| **Handle Signoff** | 18–22 px | 1.2 | `@appletheexchangetrx` |

**Rule:** Never put critical readable text below ~24 px equivalent on a `1080 × 1350` canvas—it turns illegible inside the Instagram mobile feed.

---

## 4. Alignment & Layout Rules

- **Primary Alignment:** Left-aligned editorial grids for Educational, Informative, Tips, Behind the Scenes, Event, and Testimonial posts.
- **Centered Alignment:** Reserved for pure Product Showcase hero titles, minimalist Inspirational posters, or symmetrical Engagement cards.
- **No Orphan Words:** Balance line breaks intentionally (avoid leaving one tiny trailing word alone on the last line).
- **Clear Breathing Room:** Maintain visible whitespace above and below every text block—never jam text directly against product bezels or canvas edges.

---

## 5. AI Image Model Typography Safeguards

Image-generation models can occasionally misspell long text or distort thin strokes. Prevent defects with these prompt tactics:

1. Wrap **exact** required copy inside double quotes: `Headline reads exactly: "Light, captured quietly."`
2. Specify **no extra unrequested text, no gibberish subtext, no watermarks, no random UI paragraphs**.
3. Limit total distinct text blocks to **3 or fewer** per single image whenever possible.
4. Prefer thicker **Medium / SemiBold** weights over ultra-thin Hairline weights (thin text blurs easily during rendering and Instagram compression).
5. Always inspect every single rendered letter during Step 08 Quality Control ([../image_generation/image_quality_control.md](../image_generation/image_quality_control.md)).
