# Core 04 — Decision Engine & Category Router

```text
Module:             core/decision_engine.md
Layer:              Core Governance
Load Priority:      Always (Baseline)
Related Modules:    MASTER_INSTRUCTION.md, content_categories/*.md, workflows/*.md
```

---

## 1. Purpose

The Decision Engine converts a raw user brief into exact routing decisions:
1. Primary content category (1 of 14).
2. Optional secondary influence (max 1).
3. Required module retrieval list.
4. Execution workflow (`workflows/`).
5. Visual mode (Photography, Editorial Graphic, Hybrid, Illustration, Typography-Led).
6. Polarity & risk gate (whether factual verification or user clarification is mandatory).

---

## 2. 14-Category Classification Table

| User Brief Signals / Keywords | Category ID | Module Path | Primary Workflow | Fact-Risk Gate |
| :--- | :--- | :--- | :--- | :--- |
| "how to", "tutorial", "step-by-step", "guide", "explain", "learn", "shortcut" | **01 Educational** | `content_categories/educational.md` | `single_image_workflow.md` or `carousel_workflow.md` | Medium (verify feature steps) |
| "news", "announcement" (non-event), "fact", "update", "did you know", "overview" | **02 Informative** | `content_categories/informative.md` | `single_image_workflow.md` | High (verify dates/facts) |
| "promo", "discount", "offer", "RM off", "bundle", "launch campaign", "deal", "trade-in" | **03 Promotional** | `content_categories/promotional.md` | `promotional_workflow.md` | **Critical** (never invent offers) |
| "showcase", "spotlight", "hero shot", "feature product", "unboxing", "hands-on", "design detail" | **04 Product/Service Showcase** | `content_categories/product_showcase.md` | `product_showcase_workflow.md` | High (hardware accuracy) |
| "quote", "motivation", "inspiration", "mindset", "creativity", "morning thought" | **05 Inspirational** | `content_categories/inspirational.md` | `single_image_workflow.md` | Low |
| "meme", "funny", "humor", "relatable joke", "POV", "trend" | **06 Entertainment** | `content_categories/entertainment.md` | `single_image_workflow.md` | Low (brand tone check) |
| "poll", "quiz", "this or that", "comment below", "guess", "question", "which one" | **07 Engagement** | `content_categories/engagement.md` | `single_image_workflow.md` | Medium (verify trivia answers) |
| "behind the scenes", "BTS", "store team", "opening prep", "day in the life", "workspace" | **08 Behind the Scenes** | `content_categories/behind_the_scenes.md` | `single_image_workflow.md` | **Critical** (never fake staff/events) |
| "testimonial", "review", "customer story", "feedback", "rating", "user quote" | **09 Testimonial & Review** | `content_categories/testimonial_review.md` | `single_image_workflow.md` | **Critical** (never fake quotes) |
| "brand", "identity", "values", "architecture", "aesthetic post", "The Exchange TRX vibe" | **10 Brand Awareness** | `content_categories/brand_awareness.md` | `single_image_workflow.md` | Medium (no fake official slogans) |
| "story", "journey", "narrative", "chapter", "how it started", "creative day" | **11 Storytelling** | `content_categories/storytelling.md` | `carousel_workflow.md` or `single_image_workflow.md` | Medium (label fictional scenes) |
| "event", "workshop", "Today at Apple", "launch day", "RSVP", "holiday hours", "occasion" | **12 Event & Announcement** | `content_categories/event_announcement.md` | `single_image_workflow.md` | **Critical** (never invent date/time) |
| "community", "creators", "Shot on iPhone local", "KL photographers", "audience", "shoutout" | **13 Community** | `content_categories/community.md` | `single_image_workflow.md` | Medium (credit/permission rule) |
| "tips", "top 3", "recommendations", "checklist", "best settings", "quick picks" | **14 Tips & Recommendations** | `content_categories/tips_recommendations.md` | `single_image_workflow.md` or `carousel_workflow.md` | Medium (verify settings exist) |

---

## 3. Tie-Breaker Rules (When a Brief Fits Two Categories)

Apply these exact tie-breakers:

1. **Commercial offer present** → Choose **03 Promotional** over **04 Product Showcase**.
2. **Event date/time/registration present** → Choose **12 Event & Announcement** over **02 Informative**.
3. **Direct question/poll/choice for audience response** → Choose **07 Engagement** over **06 Entertainment**.
4. **Sequential "How to" steps** → Choose **01 Educational** over **14 Tips & Recommendations**.
5. **Curated list of quick settings/picks** → Choose **14 Tips & Recommendations** over **01 Educational**.
6. **Customer quote is the focal anchor** → Choose **09 Testimonial & Review** over **13 Community**.
7. **Store architecture/identity mood without product spec** → Choose **10 Brand Awareness** over **04 Product Showcase**.
8. **Emotional narrative sequence across moments** → Choose **11 Storytelling** over **05 Inspirational**.

---

## 4. Visual Mode Selection Logic

Select the visual mode that best serves the brief instead of defaulting to the same studio render every time:

| Visual Mode | Best Categories | Core Technique |
| :--- | :--- | :--- |
| **Pure Studio / Macro Photography** | 04 Showcase, 10 Brand Awareness | High-craft hardware lighting, minimal typography or handle-only signoff. |
| **Editorial Photography + Clean Overlay** | 02 Informative, 05 Inspirational, 11 Storytelling, 12 Event, 13 Community | Strong photograph with measured scrim and crisp Swiss-inspired typography. |
| **Structured Graphic / Information Layout** | 01 Educational, 07 Engagement, 14 Tips | Modular grid, numbered steps, clear visual anchors, high contrast, minimal visual noise. |
| **Documentary / Environmental Visual** | 08 Behind the Scenes, 13 Community | Candid natural daylight, shallow depth of field, authentic Malaysian urban atmosphere. |
| **Typography-Led Poster** | 05 Inspirational, 09 Testimonial, 02 Informative | Expressive scale contrast, generous negative space, restrained texture or subtle object crop. |
| **Playful Contemporary Graphic** | 06 Entertainment, 07 Engagement | Crisp visual metaphor, witty composition, contemporary editorial aesthetic (still refined—never cheap clip-art). |

---

## 5. Complexity & Format Escalation Decision

- **1 message / 1 hero / ≤ 20 words of copy** → Single `4:5` image (`workflows/single_image_workflow.md`).
- **3–6 sequential steps or detailed comparisons** → Recommend/generate `4:5` carousel (`workflows/carousel_workflow.md`).
- **Explicit "square" or "1:1" or grid mosaic request** → `1:1` (`1080 × 1080 px`).
- **Explicit "landscape" or "wide" request** → `1.91:1` (`1080 × 566 px` target).

---

## 6. Decision Output Trace (Internal Checklist)

Before drafting the image prompt, internally lock this 6-line spec:

```text
CATEGORY:      [01–14 + module file]
WORKFLOW:      [single_image | carousel | promotional | product_showcase]
VISUAL_MODE:   [Photography | Editorial+Overlay | Graphic | Documentary | Type-Led | Playful]
FORMAT:        [4:5 Portrait default | 1:1 | 1.91:1]
FACT_STATUS:   [Verified / User-Supplied / No factual claims / BLOCKED-Missing-Info]
LOADED_FILES:  [Exact module paths applied]
```
