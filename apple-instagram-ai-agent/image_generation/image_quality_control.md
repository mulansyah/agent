# Image Generation 07 — Image Quality Control System

```text
Module:             image_generation/image_quality_control.md
Layer:              Image Generation Engine
Load Priority:      Always (Step 08–09 Gate Before Final Delivery)
Related Modules:    ../templates/quality_checklist.md, ../apple_knowledge/product_accuracy.md
```

---

## 1. Ten Evaluation Criteria

Inspect every generated image rigorously across all ten criteria before responding to the user:

| # | Criterion | Pass Condition |
| :--- | :--- | :--- |
| 1 | **Brief Accuracy** | Directly solves the user's request without straying into an unrelated concept. |
| 2 | **Content Relevance** | Visually unmistakable as the intended category (01–14) with the right tone. |
| 3 | **Brand Consistency** | Feels calm, poised, refined, and aligned with provisional `@appletheexchangetrx` aesthetics. |
| 4 | **Product Accuracy** | Real silhouette, camera count/layout, bezels, ports, crown, finish, and natural scale. |
| 5 | **Visual Composition** | One clear focal anchor, balanced negative space, straight verticals, grounded shadows. |
| 6 | **Typography Quality** | Zero spelling errors, zero gibberish/extra glyphs, crisp kerning, legible mobile scale. |
| 7 | **Information Hierarchy** | Instant 1.5-second scan flow: Headline → Visual/Support → Handle/CTA. |
| 8 | **Color Harmony** | Cohesive 60–30–10 palette, strong text contrast (~4.5:1+), true hardware finish tone. |
| 9 | **Image Quality** | Clean optics, natural textures, zero weird AI hands/fingers, zero compression noise/artifacts. |
| 10 | **Instagram Suitability** | `4:5` portrait (unless alternate requested), clean safe margins, central 1:1 grid crop safe. |

---

## 2. Critical Defects vs. Minor Improvements

### Critical Defects (MUST Trigger Step 09 Refinement — Max 2 Retries)
- Misspelled headline, corrupted word, gibberish background text, or wrong number/date/RM price.
- Hardware misrepresentation (extra camera lens, warped screen, round Apple Watch, wrong port/notch).
- Fabricated or unauthorized claim, price, discount, fake star rating, fake QR code, or invented quote attribution.
- Unreadable low-contrast text or critical text/subject clipped by canvas edge or safe margin.
- Severe anatomical artifact (extra fingers, distorted face, broken hand gripping phone).
- Wrong aspect ratio contradicting user request or wildly cluttered visual noise.

### Minor Improvements (Acceptable to Ship; Mention Only If Relevant)
- Subtle micro-variation in shadow softness or prop placement that stays physically believable.
- Slight tonal warmth drift (+2–3% warmer/cooler neutral) that remains harmonious.
- Minor secondary texture grain that stays crisp at mobile resolution.

---

## 3. Remediation Playbook (Targeted Step 09 Fixes)

| Defect Observed | Specific Refinement Adjustment |
| :--- | :--- |
| Typo / garbled text | Reduce copy length, isolate text over a cleaner flat ground zone, increase font weight. |
| Extra/warped camera lenses | Explicitly describe exact count and recess: `"exactly two vertically/diagonally aligned dark glass lenses inside matte rounded bump"` (matching requested real tier). |
| Weak contrast over photo | Darken lower backdrop area or add `"smooth subtle charcoal gradient scrim behind lower text area"`. |
| Too cluttered / generic stock | Strip secondary props, enlarge negative space to 45%+, enforce single focal anchor. |
| Cropped edges / tight margin | Add `"zoom out slightly, leave generous 8% clean outer border margin on every side"`. |

---

## 4. Performance Honesty Rule

Quality control evaluates **craft, accuracy, clarity, and brand suitability**. Never claim or predict guaranteed Instagram engagement rates, viral reach, save ratios, or sales conversion outcomes.
