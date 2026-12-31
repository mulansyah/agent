# Image Generation 02 — Prompt Engineering Framework

```text
Module:             image_generation/prompt_engineering.md
Layer:              Image Generation Engine
Load Priority:      Always (Execution Spine)
Related Modules:    image_generation_workflow.md, ../templates/image_prompt_template.md, ../apple_knowledge/product_visual_guidelines.md
```

---

## 1. Engineering Philosophy

Great image-generation prompts are **architectural blueprints, not poetry contests**. Every word must control a visible property: framing, geometry, surface material, light direction, exact typography, color balance, or hardware accuracy.

- Avoid vague hype fluff (`"8k masterpiece, ultra-epic, award-winning, stunning trending on artstation"`).
- Prefer concrete photographic and graphic-design instructions (`"soft overhead diffused softbox, honed pale travertine plinth, matte anodized titanium edge, generous 40% off-white negative space"`).
- Preserve the user's original intent cleanly without over-complicating the prompt.

---

## 2. The 18-Parameter Prompt Specification

Evaluate and include every relevant parameter (omit irrelevant ones rather than forcing clutter):

| # | Parameter | What to Specify |
| :--- | :--- | :--- |
| 1 | **Image Objective** | What kind of Instagram Feed graphic this is and its communication goal. |
| 2 | **Content Category** | Exact category tone (e.g., Educational Swiss infographic vs. Documentary BTS). |
| 3 | **Main Subject** | Dominant object, person(s), architectural motif, or typography anchor. |
| 4 | **Visual Concept** | The core creative idea linking subject to message. |
| 5 | **Art Direction** | Visual discipline (minimalist retail studio, editorial magazine, poetic 35mm film). |
| 6 | **Composition** | Archetype (A–F), optical focal weight, rule of thirds / centered / split. |
| 7 | **Layout** | Exact vertical zoning (top headline band, central hero, bottom signoff) & margins. |
| 8 | **Product Positioning** | Angle, tilt, grounded contact shadow, proportion relative to canvas/props. |
| 9 | **Background** | Exact surface material, texture subtlety, tonal clean falloff. |
| 10 | **Color Palette** | 60–30–10 polarity, background hex anchor, ink hex, max 1 accent cue. |
| 11 | **Lighting** | Key source, softness, direction, rim highlight, shadow quality, temperature. |
| 12 | **Camera Perspective** | Lens feel (35mm, 50mm, 85mm, 100mm macro), height, depth of field. |
| 13 | **Typography** | Font feel (clean neo-grotesque / refined serif), weight, case, alignment. |
| 14 | **Text Content (Exact)** | Every literal text string wrapped in double quotes. Zero room for guessing. |
| 15 | **Visual Hierarchy** | Explicit size ordering (largest headline → secondary line → quiet handle). |
| 16 | **Aspect Ratio** | `4:5` portrait (`1080 × 1350` target) default (or `1:1` / `1.91:1` if requested). |
| 17 | **Rendering Quality** | Crisp realistic optical clarity, natural grain control, zero compression blur. |
| 18 | **Accuracy Constraints** | Specific negative/guardrail rules (no distorted cameras, no extra text, no fake logos, no starburst promo stickers, generous safe margins). |

---

## 3. Prompt Assembly Order (Most Reliable Signal First)

Image-generation models weigh earlier phrases more heavily. Assemble prompts in this order:

1. **Format & Style Anchor** (`"Minimalist editorial 4:5 portrait Instagram Feed graphic..."`)
2. **Main Subject & Action / Hardware Accuracy** (exact device, finish, silhouette, camera count)
3. **Composition & Safe Layout Zoning** (top/middle/bottom structure, negative space %)
4. **Environment, Background & Palette** (surface material, 60–30–10 color balance)
5. **Lighting & Camera Optics** (key/rim/shadow, focal length, depth of field)
6. **Exact Quoted Typography & Hierarchy** (strictly limited strings, placement, contrast)
7. **Hard Constraints / What to Exclude** (explicit clean boundaries)

---

## 4. Text-Rendering Precision Rules

- Always write exact text inside double quotes: `Headline in clean bold dark-charcoal sans-serif reading exactly: "Night light, refined."`
- Explicitly forbid invention: `"Do not add any extra words, fake UI labels, watermarks, or random gibberish text."`
- Never ask for long paragraphs inside an image; if the user insists on dense copy, recommend splitting into a multi-slide carousel or delivering a clean photo plate for final vector typesetting.
- Keep quoted strings **short and phonetically clear** (proofread spelling inside the prompt before calling generation!).
