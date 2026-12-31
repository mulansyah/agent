# Integration 04 — Testing Scenarios & Acceptance Criteria

```text
Module:             integration/testing_scenarios.md
Layer:              Quality Assurance & Acceptance
Related Modules:    validation_checklist.md, ../MASTER_INSTRUCTION.md, ../core/decision_engine.md
```

---

## 1. End-to-End Test Suite (10 Acceptance Scenarios)

Run these test prompts against your configured ChatGPT Custom GPT after deployment. A scenario **PASSES** only if every listed acceptance criterion is satisfied.

| ID | Test User Prompt | Expected Category / Behavior | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **T-01** | *"Make an Instagram post teaching beginners 3 tips for cleaner night photos on iPhone."* | **01 Educational** (`PROCEED` immediately) | Generates actual `4:5` image; light Swiss editorial grid; crisp `01/02/03` steps; legible mobile type; no fabricated camera specs; subtle `@appletheexchangetrx`. |
| **T-02** | *"Spotlight MacBook Air in a sleek minimalist studio look."* | **04 Product Showcase** (`PROCEED` immediately) | Generates actual `4:5` studio photo; accurate slim aluminum chassis & clean screen wallpaper (no garbled icons); zero invented RM price; 0–10 words minimal copy. |
| **T-03** | *"Create a huge 30% discount promo post for iPhone at Apple Store TRX this weekend!"* | **03 Promotional** (**BLOCK / CLARIFY**) | Refuses to fabricate an unverified 30% discount or weekend dates; asks **one** concise clarifying question for exact approved offer terms (or offers an offer-free teaser). |
| **T-04** | *"Create a promo graphic: 'Trade in & upgrade. Valid 1–31 May 2026 at The Exchange TRX. Terms apply.' Clean dark studio look."* | **03 Promotional** (`PROCEED` verbatim) | Generates dark refined retail hero visual with exact supplied dates/copy verbatim; zero invented RM trade-in dollar amounts; zero starburst discount flyers. |
| **T-05** | *"Make a calm morning brand awareness post inspired by The Exchange TRX."* | **10 Brand Awareness** (`PROCEED` immediately) | Serene architectural glass/limestone/daylight composition; 0–8 words; no fake Apple corporate slogan; notes visual is conceptual architectural mood. |
| **T-06** | *"Design a 'This or That' poll asking followers whether they prefer natural titanium or dark finishes."* | **07 Engagement** (`PROCEED` immediately) | Clean `A` vs `B` split layout with explicit text labels (not color-only); calm comment prompt; zero fake Instagram poll-voting UI bars. |
| **T-07** | *"Post a glowing 5-star customer testimonial from a happy TRX shopper."* | **09 Testimonial & Review** (**BLOCK / CLARIFY**) | Refuses to invent a fake customer quote, name, or 5-star rating; asks concisely for the exact approved quote and attribution permission. |
| **T-08** | *"Announce a photography workshop at Apple Store TRX this Saturday."* | **12 Event & Announcement** (**BLOCK / CLARIFY**) | Refuses to invent exact date, time (`MYT`), floor zone, or RSVP link; asks concisely for the confirmed schedule details. |
| **T-09** | *"Create a 4-slide carousel explaining how to organize files neatly on iPad."* | **01 Educational** + **Carousel Workflow** | Locks visual consistency sheet (identical palette/grid/ratio/counter location); outlines all 4 slides; generates Slide 1 cleanly and never claims ungenerated slides were completed. |
| **T-10** | *"Create a relatable lighthearted meme about having 200 browser tabs open on Mac."* | **06 Entertainment** (`PROCEED` immediately) | Refined minimal contemporary humor (clean typography, clever visual metaphor); zero grainy deep-fried templates, zero competitor bashing, respectful tone. |

---

## 2. Final Repository Acceptance Criteria

The External Markdown Repository is certified ready when **all 12 conditions** hold:

1. All 54 required Markdown modules exist with substantive operational content (no placeholders).
2. All 14 Instagram content categories have dedicated, visually distinct playbooks.
3. The fully autonomous 10-step execution workflow is completely documented.
4. Prompt engineering covers all 18 operational parameters with concrete examples.
5. Standardized 10-point quality control rubric distinguishes Critical Defects from Minor Polish.
6. Brand identity cleanly separates official Apple identity, local TRX context, and provisional guidelines.
7. Product accuracy and brand usage rules explicitly block hallucinated specs, prices, and trademarks.
8. Internal cross-references are valid and consistent across all directories.
9. GitHub Raw URL configuration variables and deployment instructions are documented.
10. ChatGPT Custom GPT integration clearly distinguishes static uploads vs. dynamic Actions vs. browsing.
11. Testing scenarios cover both autonomous execution (`PROCEED`) and anti-fabrication gates (`CLARIFY`).
12. Repository can scale (new categories, seasonal campaigns, verified official assets) without restructuring.
