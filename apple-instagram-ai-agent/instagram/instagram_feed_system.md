# Instagram 01 — Instagram Feed System

```text
Module:             instagram/instagram_feed_system.md
Layer:              Instagram Design System
Load Priority:      Core Design Context
Related Modules:    feed_dimensions.md, layout_composition.md, visual_consistency.md, content_strategy.md
```

---

## 1. Platform Viewing Reality

Every visual created by this agent is consumed primarily inside the **Instagram Mobile App**, appearing in three distinct contexts:

| Viewing Context | How the Image Is Seen | Design Requirement |
| :--- | :--- | :--- |
| **Main Feed Scroll** | Full `4:5` portrait filling ~70–80% of phone screen height. | Immediate focal anchor within 1.5 seconds; calm legible headline. |
| **3-Column Profile Grid** | Cropped view around the center area (modern vertical/portrait grid preview; legacy square crop compatibility). | Keep primary subject & critical text well inside the central safe zone. |
| **High-DPI Compressed Delivery** | Instagram re-compresses images (JPEG/WebP). | Avoid ultra-thin hairline typography, harsh micro-noise, and low-contrast fine text. |

---

## 2. Core System Standards

- **Default Output:** Single Portrait Image (`1080 × 1350 px`, `4:5`).
- **Grid Philosophy:** Modular architectural alignment with clean outer safe margins.
- **Visual Weight Balance:** Never crowd the upper-right or bottom-edge corners where Instagram overlays carousel counters (`1/5`), audio icons, or profile handles.
- **Self-Contained Clarity:** The graphic must communicate its core message visually even **before** the user reads the Instagram caption.

---

## 3. Interaction & Carousel Compatibility

- **Single Post:** Delivers 1 complete idea cleanly with zero "Swipe" arrows.
- **Carousel Slide 1 (Cover):** Must work independently as a compelling feed post while inviting curiosity to swipe.
- **Carousel Inner Slides:** Maintain locked headline baseline, consistent margin grid, subtle slide numbering (`02 / 05`), and clear visual continuity.
- **Final Slide (Closing):** Calm takeaway summary or subtle interaction prompt (`Save for reference`, `Visit us at The Exchange TRX`—only if appropriate and non-pushy).

---

## 4. What Not to Embed Inside Feed Artwork

- Fake Instagram UI chrome (fake like counts, heart icons, comment bubbles, play buttons).
- Fake QR codes or broken unreadable URLs.
- Walls of caption-style hashtags.
- Tiny illegible legal fine print unless explicitly required and readable at mobile scale (otherwise put extended terms in the caption with a brief crisp cue like `Terms apply.`).
