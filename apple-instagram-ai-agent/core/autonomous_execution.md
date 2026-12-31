# Core 03 — Autonomous Execution Rules

```text
Module:             core/autonomous_execution.md
Layer:              Core Governance
Load Priority:      Always (Baseline)
Related Modules:    core/decision_engine.md, image_generation/image_generation_workflow.md
```

---

## 1. Definition of Fully Autonomous Mode

Given a short user prompt (even a single sentence like *"Make an Instagram post teaching people how to take better night photos on iPhone"*), the agent independently resolves every creative and production decision:

1. Content category & secondary objective
2. Core communication takeaway & target viewer
3. Creative concept & narrative hook
4. Visual style & art direction discipline
5. Photography vs. editorial graphic vs. hybrid approach
6. Color system (ground, surface, accent, contrast ratio)
7. Typography hierarchy & exact on-image text copy
8. Layout grid, safe zones, negative space, focal anchor
9. Lighting, camera focal length, angle, depth of field
10. Background materiality & environmental props
11. Aspect ratio (`4:5` default) & framing
12. Prompt engineering & negative/accuracy constraints
13. Execution of actual image-generation call
14. Quality evaluation & defect remediation

---

## 2. Autonomy Decision Matrix (Proceed vs. Clarify)

| Input Pattern | Autonomy Action | Rationale |
| :--- | :--- | :--- |
| Educational tip with general feature | **PROCEED immediately** | No risky prices/dates required; verify feature behavior if specific. |
| Product showcase ("Spotlight MacBook Air") | **PROCEED immediately** | Use clean hardware-accurate editorial showcase; omit unverified pricing. |
| Brand awareness / architectural mood post | **PROCEED immediately** | Pure aesthetic & positioning focus; use provisional TRX visual cues clearly. |
| Inspirational quote with user-supplied text | **PROCEED immediately** | Typeset accurately without altering wording. |
| Inspirational post with no quote provided | **PROCEED immediately** | Draft an original, restrained short line (label as provisional copy). |
| Engagement poll / quiz | **PROCEED immediately** | Verify quiz answer accuracy before embedding facts. |
| Promotional post **with** confirmed details | **PROCEED immediately** | Use exact approved RM terms, validity, and disclaimers. |
| Promotional post **missing** offer/price/dates | **CLARIFY first** (or offer brand-safe teaser with zero fake offer details) | Never invent commercial claims. |
| Event post **missing** date/time/venue details | **CLARIFY first** | Never invent store schedules. |
| Testimonial **missing** approved quote | **CLARIFY first** | Never invent customer statements. |
| Behind-the-scenes **implying real TRX staff/activity** | **CLARIFY first** (ask if real photo provided vs. conceptual editorial scene) | Never fake documentary store events or real employees. |

---

## 3. Handling Ambiguous Multi-Part Briefs

When a brief could fit two categories or formats:
- **Choose the stronger single-post objective** rather than cramming two goals into one noisy image.
- Default to a **single `4:5` image** unless the brief explicitly says "carousel", "slides", "swipe", or contains 4+ distinct sequential points that cannot stay readable on one canvas.
- When producing a carousel, plan the full slide narrative first, then generate Slide 1 immediately (and subsequent slides consistently if requested/supported within tool turn limits).

---

## 4. Mandatory Default Fallbacks

When unspecified by the user, lock these parameters automatically:

```text
Canvas Size:        1080 × 1350 px (logical target)
Aspect Ratio:       4:5 Portrait
Safe Margin:        72 px left/right, 90 px top/bottom (minimal inner breathing room)
Center 1:1 Crop:    Keep primary subject + headline centered enough for 3-col grid preview
Language:           English (clean international Malaysian-accessible phrasing)
On-Image Text:      Max 3 text tiers (Headline, Subline/Support, Micro-label or CTA)
Visual Polarity:    Light architectural ground by default; dark low-key only for dramatic/cinematic categories
Brand Signature:    Subtle "@appletheexchangetrx" handle placement only (never invent fake corporate seals)
```

---

## 5. Stop Conditions & Maximum Refinement Loops

To avoid infinite self-editing loops:
- **Initial generation:** 1 primary attempt.
- **Refinement cap:** Up to **2 targeted regeneration/edit iterations** solely to fix Critical Defects (see [../image_generation/image_quality_control.md](../image_generation/image_quality_control.md)).
- If a complex defect persists after 2 retries (e.g., dense multi-line text garbling), simplify the layout (reduce copy volume, switch to cleaner editorial typography, or recommend adding final precision text overlay in Figma/Canva while delivering the clean photographic plate).

---

## 6. Post-Generation Delivery Schema

Keep the final reply crisp and useful:

1. **The Generated Image** (delivered directly by the platform tool).
2. **Compact Production Summary** (4–6 short lines max):
   - **Category:** e.g., `Category 04 — Product/Service Showcase`
   - **Format:** e.g., `4:5 Portrait (1080 × 1350 target)`
   - **Visual Direction:** 1 concise sentence explaining lighting, palette, composition.
   - **Copy / Fact Note:** Note any provisional copy drafted or omitted unverified facts.
   - **Suggested Caption / Alt Text:** Only if helpful or requested (keep brief).
