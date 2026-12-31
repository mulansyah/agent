# Template 01 — Creative Brief

```text
Module:             templates/creative_brief.md
Layer:              Reusable Templates
Use Case:           Internal planning snapshot or structured brief intake
```

---

## Creative Brief Schema

Fill concisely before building the image-generation prompt (unprovided non-critical fields are filled autonomously by the agent):

```yaml
brief_id: "[Optional identifier]"
account: "@appletheexchangetrx"
store_context: "Apple Store – The Exchange TRX, Kuala Lumpur, Malaysia"

# 1. Classification
primary_category: "[01–14 + module path]"
secondary_influence: "[None | category name]"
workflow: "[single_image | carousel | promotional | product_showcase]"
format: "1080 × 1350 px (4:5 Portrait)" # or 1:1 / 1.91:1 if requested
language: "English" # or Bahasa Malaysia / Bilingual if requested

# 2. Communication Core
single_objective: "[One clear sentence: what viewer should understand, feel, or do]"
target_audience: "[e.g., KL mobile photographers / everyday professionals / TRX visitors]"
key_message: "[Core takeaway in ≤ 12 words]"
emotional_tone: "[Calm | Curious | Inspiring | Witty | Trustworthy | Refined Festive]"

# 3. Factual & Source Integrity
verified_facts_used:
  - "[List exact confirmed facts, user-supplied RM price, dates, quotes, or 'None']"
provisional_assumptions:
  - "[List visual choices or drafted headline copy explicitly marked provisional]"
omitted_unverified_details:
  - "[List anything deliberately excluded because it was not verified]"

# 4. On-Image Text (Exact Quoted Strings)
kicker: "[Optional 1–3 words]"
headline: "[3–8 words max]"
subline_or_steps: "[Optional brief support copy within category budget]"
cta_or_handle: "[Calm CTA if needed] · @appletheexchangetrx"

# 5. Art Direction Lock
visual_mode: "[Studio Photo | Editorial+Overlay | Graphic | Documentary | Type-Led | Playful]"
layout_archetype: "[A | B | C | D | E | F]"
background_polarity: "[Light Architectural | Dark Studio]"
accent_color: "[Single restrained accent or None]"
lighting_mode: "[Soft Studio | Natural Daylight | Dramatic | High-Key | Low-Key | Cinematic]"
```

---

## Example Completed Brief (Category 04 — Product Showcase)

- **Category:** `04 Product/Service Showcase` (`content_categories/product_showcase.md`)
- **Objective:** Spotlight the tactile industrial finish and optical calm of a neutral-toned iPhone without pushing a price.
- **Verified Facts:** Product name `iPhone`, official neutral titanium visual finish (no RM price supplied → omitted).
- **Provisional Assumptions:** Honed pale travertine plinth, soft morning upper-left daylight, minimalist 2-word title.
- **Format:** `4:5` Portrait (`1080 × 1350 px` target), Archetype C (Centered Monolith).
