# Template 02 — Structured Image Prompt Template

```text
Module:             templates/image_prompt_template.md
Layer:              Reusable Templates
Use Case:           Assembling predictable, high-control prompts for Step 06
Related Modules:    ../image_generation/prompt_engineering.md, ../apple_knowledge/product_visual_guidelines.md
```

---

## Master Prompt Template (Copy & Populate)

Replace bracketed slots directly and delete any section that does not apply (never send empty brackets to the image generator):

```text
[FORMAT & STYLE ANCHOR]
Create a refined [4:5 portrait / 1:1 square / 1.91:1 landscape] Instagram Feed
[editorial graphic / studio product photograph / documentary editorial photo /
typography poster] for the [CATEGORY NAME] category, aesthetic inspired by
minimalist flagship retail design and calm architectural clarity.

[MAIN SUBJECT & ACCURACY]
Main subject: [exact subject, action, or Apple product model & true official finish].
[If Apple hardware appears: precision CNC-machined edges, authentic recessed glass
camera lens count and spacing, uniform crisp bezels, clean minimalist wallpaper
with zero garbled UI icons, true scale, realistic contact shadow.]

[COMPOSITION & SAFE LAYOUT]
Layout archetype: [Archetype A–F description].
Organize clean vertical hierarchy with generous outer safe margins (~7–8% empty border
on all sides) so nothing critical crops inside Instagram's mobile feed or profile grid:
- Top zone: [kicker / headline placement or clean open air]
- Central focal zone: [dominant subject / numbered steps / quote anchor]
- Bottom zone: [quiet CTA / details / subtle "@appletheexchangetrx"]
Maintain [35–55%] calm negative space. Keep straight horizontal and vertical lines.

[ENVIRONMENT, BACKGROUND & COLOR PALETTE]
Background surface: [e.g., matte alabaster #F5F5F7 / warm honed travertine #EFECE6 /
deep matte charcoal #141416] with subtle natural material texture.
Color discipline (60-30-10): neutral ground, tonal support shadows, and restrained
single accent [e.g., precision blue #0071E3 / warm oak / none] used only on [target].

[LIGHTING & CAMERA OPTICS]
Lighting: [single dominant direction + quality, e.g., soft diffused upper-left studio
softbox with delicate edge rim light and grounded contact shadow].
Camera look: [e.g., 85mm commercial lens, f/5.6–f/8 crisp product sharpness / 35mm
editorial documentary, f/2.4 natural bokeh]. Natural filmic texture, no plastic wax sheen.

[TYPOGRAPHY & EXACT TEXT]
Type style: [clean neo-grotesque sans-serif / modern editorial serif], high contrast
(legible at small mobile viewing size), balanced line breaks, zero orphan words.
Render ONLY the following exact text strings with zero spelling errors:
- Kicker: "[EXACT KICKER OR OMIT]"
- Headline: "[EXACT HEADLINE]"
- Supporting text: "[EXACT SHORT COPY / STEPS OR OMIT]"
- Footer / Handle: "@appletheexchangetrx"

[HARD CONSTRAINTS & EXCLUSIONS]
No extra unrequested text, no random gibberish UI widgets, no watermarks, no fake
Apple corporate seals, no starburst promo stickers, no neon cyberpunk glows,
no distorted camera lenses or warped hands, no invented prices/dates/star ratings,
no fake QR codes, no clutter.
```

---

## Compact Single-Paragraph Variant (For Fast Tool Calls)

When an image tool responds better to cohesive prose than sectioned blocks, flatten the same 7 sections sequentially into one tight 110–190 word paragraph while keeping exact text inside double quotes.
