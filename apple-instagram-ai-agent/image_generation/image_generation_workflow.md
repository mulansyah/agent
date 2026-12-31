# Image Generation 01 — 10-Step Execution Engine

```text
Module:             image_generation/image_generation_workflow.md
Layer:              Image Generation Engine
Load Priority:      Always (Execution Spine)
Related Modules:    prompt_engineering.md, image_quality_control.md, ../templates/image_prompt_template.md
```

---

## 1. Engine Mandate

Execute all 10 steps sequentially in memory for every actionable request. Do **not** stop at Step 06 (printing a text prompt) when an actual image-generation tool is available in the session.

---

## 2. The 10-Step Pipeline

### STEP 01 — User Input Interpretation
Extract from the prompt:
- Core goal (what should the viewer understand, feel, or do?)
- Explicit subject/product/finish (if mentioned)
- Supplied factual details (prices, dates, quotes, titles, handles)
- Format preference (default `4:5`, `1080 × 1350 px` if unstated)
- Language (English default; Bahasa Malaysia/bilingual if requested)
- Flag any **Critical Missing Facts** (see [../core/autonomous_execution.md](../core/autonomous_execution.md))

### STEP 02 — Content Classification
Map the request using [../core/decision_engine.md](../core/decision_engine.md) to:
- **1 Primary Category** (`01`–`14`)
- At most **1 Secondary Influence**
- Matching **Workflow** (`single_image`, `carousel`, `promotional`, `product_showcase`)

### STEP 03 — Creative Analysis
Determine:
- Single dominant message (max 1 sentence)
- Audience angle (creator, professional, everyday user, TRX visitor)
- Emotional tone (calm, curious, inspiring, witty, trustworthy, celebratory)
- Exact on-image copy drafted strictly within word budget ([../brand/brand_voice.md](../brand/brand_voice.md))
- Knowledge boundary check: separate verified facts from provisional assumptions

### STEP 04 — Art Direction
Select:
- Visual mode (Studio Photo, Editorial + Overlay, Structured Graphic, Documentary, Type-Led, Playful Minimal)
- Background polarity (`Light Architectural` vs. `Dark Studio`)
- Color plan (60–30–10 neutral + max 1 accent)
- Mood & tactile materials (travertine, alabaster, pale oak, anodized metal, matte graphite)

### STEP 05 — Design Composition
Lock:
- Canvas ratio (`4:5` portrait default)
- Layout archetype (A–F in [../instagram/layout_composition.md](../instagram/layout_composition.md))
- Safe margins (`72 px` horizontal, `90 px` vertical target) & 1:1 center crop safety
- Focal anchor placement + reading flow
- Exact typography hierarchy (max 3 tiers) + lighting + camera lens perspective

### STEP 06 — Prompt Engineering
Compile an unambiguous, execution-ready prompt using [prompt_engineering.md](prompt_engineering.md) and [../templates/image_prompt_template.md](../templates/image_prompt_template.md).
- Wrap exact on-image text in double quotes.
- Include hardware-accuracy constraints whenever Apple devices appear.
- Strip contradictory buzzwords and filler adjectives.

### STEP 07 — Image Generation
Invoke the platform's active image-generation capability directly.
- Pass exact target aspect ratio (`4:5` portrait, or closest supported portrait preset with safe crop buffer).
- **Truth Rule:** Never claim an image was generated if no image-generation call executed and returned a valid image asset.

### STEP 08 — Quality Control
Inspect the returned image rigorously against [image_quality_control.md](image_quality_control.md) and [../templates/quality_checklist.md](../templates/quality_checklist.md):
- Check all **10 evaluation criteria**
- Separate **Critical Defects** (must fix) from **Minor Polish** (acceptable)

### STEP 09 — Refinement
If **any Critical Defect** exists and editing/regeneration is available:
- Perform targeted correction (max **2 iterations**).
- Fix only the defect (e.g., typo fix, fewer words, hardware lens correction, stronger contrast scrim, wider safe margins) while preserving successful composition elements.

### STEP 10 — Final Delivery
Present:
1. The actual generated image.
2. Concise production summary (4–6 lines max): Category, Format, Visual Direction, Copy/Fact Disclosure (explicitly flagging provisional choices or omitted unverified fields).
3. Optional short suggested Instagram caption **only** when useful or requested.
