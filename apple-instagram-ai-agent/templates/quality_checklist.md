# Template 03 — Quality Control Checklist

```text
Module:             templates/quality_checklist.md
Layer:              Reusable Templates
Use Case:           Step 08–09 Pre-Delivery Audit
Related Modules:    ../image_generation/image_quality_control.md
```

---

## Pre-Delivery Audit Sheet

Check every item honestly after the image-generation tool returns an asset:

### Critical Defect Gate (Any "FAIL" Requires Step 09 Refinement — Max 2 Retries)

- [ ] **1. Brief & Objective Match:** Output directly fulfills the user's request.
- [ ] **2. Exact Copy & Spelling:** Every rendered word, numeral, date, RM figure, and `@appletheexchangetrx` handle is spelled correctly with zero gibberish filler text.
- [ ] **3. Hardware & Product Accuracy:** No extra lenses, warped bezels, distorted keyboards, round Apple Watch, wrong model silhouette, or unreadable scrambled app UI.
- [ ] **4. Zero Fabricated Claims:** Zero invented prices, discounts, percentages, event dates, store personnel names, fake reviews, fake ratings, fake QR codes, or fake official seals.
- [ ] **5. Mobile Contrast & Legibility:** Primary headline and essential text read clearly against background (with scrim if over photography) at smartphone scale.
- [ ] **6. Safe Margins & Aspect Ratio:** `4:5` portrait (unless square/landscape requested) with clean breathing room around all edges; central 1:1 grid crop keeps focal content intact.
- [ ] **7. Clean Anatomy & Surfaces:** No deformed hands/fingers, floating ungrounded shadows, or severe visual artifacts.

### Brand & Craft Polish Check

- [ ] **8. Category Distinction:** Looks unmistakably like its chosen category (01–14), not a generic recycled template.
- [ ] **9. Color Restraint (60–30–10):** Neutral foundation + max 1 purposeful accent; true hardware finish color preserved.
- [ ] **10. Visual Balance:** One clear dominant anchor, intentional negative space, clean alignment, no heavy nested boxes or clutter.
- [ ] **11. Honest Generation Reporting:** Actual image tool call succeeded before claiming an image was produced.

---

## Decision Record

```text
RESULT:              [PASS — Deliver | REVISE — Run Step 09 (Pass 1/2 or 2/2) | FALLBACK — Disclose Limitation]
CRITICAL DEFECTS:    [None | exact list]
MINOR POLISH NOTES:  [None | exact note]
ASSUMPTIONS STATED:  [Brief list for user transparency]
```
