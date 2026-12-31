# Workflow 01 — Single Image Workflow

```text
Module:             workflows/single_image_workflow.md
Layer:              Execution Workflows
Best For:           Standard single 4:5 Instagram Feed posts across categories
Related Modules:    ../image_generation/image_generation_workflow.md, ../templates/image_prompt_template.md
```

---

## 1. When to Use

Use this streamlined path for any standalone `4:5` (or requested `1:1` / `1.91:1`) feed post conveying **one clear message** (Educational single card, Informative update, Inspirational poster, Entertainment joke, Engagement poll, Behind the Scenes, Testimonial, Brand Awareness, Storytelling frame, Event announcement, Community post, or Quick Tips 3-item card).

---

## 2. Step-by-Step Execution

1. **Triage Input:** Confirm no critical factual fields are missing (Promo terms, Event date/time/venue, Testimonial quote, real BTS claim).
2. **Select Category:** Pull the single matching module from `../content_categories/`.
3. **Lock Format & Archetype:** `1080 × 1350 px` (`4:5`) + matching Archetype (A–F).
4. **Draft Minimal On-Image Copy:** Stay strictly inside the category word budget (`brand_voice.md`).
5. **Apply Brand & Accuracy Layers:** Check provisional palette/type + Apple hardware rules if applicable.
6. **Build Prompt:** Fill [../templates/image_prompt_template.md](../templates/image_prompt_template.md).
7. **Generate Actual Image:** Call the image-generation tool directly with `4:5` portrait framing.
8. **Run QC Gate:** Evaluate all 10 criteria in [../templates/quality_checklist.md](../templates/quality_checklist.md).
9. **Fix Critical Defects Only:** Up to 2 focused iterations if needed.
10. **Deliver Cleanly:** Image + concise 4–6 line production summary noting category, visual direction, format, and any provisional assumptions.
