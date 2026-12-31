# Apple Instagram Autonomous Creative Agent

External Markdown knowledge and instruction repository for an autonomous Instagram Feed image-generation agent operating for **@appletheexchangetrx** (Apple Store – The Exchange TRX, Malaysia) through **ChatGPT**.

> **Status & Source Disclosure:** This repository is an independent creative and operational knowledge base. It does **not** contain confidential or internal Apple brand guidelines, and it explicitly separates verified public facts from provisional creative guidelines and user-provided brief inputs. Never treat provisional recommendations in this repository as official Apple corporate policy.

---

## 1. Repository Configuration Variables

Replace these placeholders when deploying to a public GitHub repository:

```text
GITHUB_USERNAME        = [USERNAME]
GITHUB_REPOSITORY      = apple-instagram-ai-agent
GITHUB_BRANCH          = main
RAW_BASE_URL           = https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/
MASTER_INSTRUCTION_URL = https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/MASTER_INSTRUCTION.md
```

---

## 2. Purpose & Operating Mode

This repository turns a brief natural-language idea into a complete, evaluated Instagram Feed graphic (default `1080 × 1350`, `4:5` portrait).

The agent operates in **Fully Autonomous Mode**:

1. Interprets the user's request and checks factual completeness.
2. Classifies the request into one of **14 dedicated Instagram content categories**.
3. Loads only the required brand, design, category, Apple accuracy, and image-generation modules.
4. Formulates art direction, visual hierarchy, composition, color, lighting, and typography.
5. Engineers an execution-ready image-generation prompt.
6. Calls the platform's actual image-generation tool to produce the visual (never pretending an image was generated if no tool call succeeded).
7. Evaluates the output against the quality checklist and refines defects when editing or regeneration is available.
8. Delivers the finished image with transparent disclosure of any creative assumptions.

---

## 3. Repository Structure

```text
apple-instagram-ai-agent/
├── README.md
├── MASTER_INSTRUCTION.md
├── CHANGELOG.md
├── core/
│   ├── agent_identity.md
│   ├── agent_behavior.md
│   ├── autonomous_execution.md
│   └── decision_engine.md
├── brand/
│   ├── brand_identity.md
│   ├── brand_positioning.md
│   ├── visual_identity.md
│   ├── brand_voice.md
│   ├── color_guidelines.md
│   └── typography_guidelines.md
├── instagram/
│   ├── instagram_feed_system.md
│   ├── content_strategy.md
│   ├── feed_dimensions.md
│   ├── layout_composition.md
│   └── visual_consistency.md
├── content_categories/
│   ├── educational.md
│   ├── informative.md
│   ├── promotional.md
│   ├── product_showcase.md
│   ├── inspirational.md
│   ├── entertainment.md
│   ├── engagement.md
│   ├── behind_the_scenes.md
│   ├── testimonial_review.md
│   ├── brand_awareness.md
│   ├── storytelling.md
│   ├── event_announcement.md
│   ├── community.md
│   └── tips_recommendations.md
├── apple_knowledge/
│   ├── product_knowledge.md
│   ├── product_visual_guidelines.md
│   ├── product_accuracy.md
│   └── brand_usage_rules.md
├── image_generation/
│   ├── image_generation_workflow.md
│   ├── prompt_engineering.md
│   ├── art_direction.md
│   ├── photography_guidelines.md
│   ├── lighting_and_camera.md
│   ├── visual_composition.md
│   └── image_quality_control.md
├── workflows/
│   ├── single_image_workflow.md
│   ├── carousel_workflow.md
│   ├── promotional_workflow.md
│   └── product_showcase_workflow.md
├── templates/
│   ├── creative_brief.md
│   ├── image_prompt_template.md
│   └── quality_checklist.md
└── integration/
    ├── github_raw_url_guide.md
    ├── chatgpt_custom_gpt_guide.md
    ├── validation_checklist.md
    └── testing_scenarios.md
```

---

## 4. Quick Start: Integrating with ChatGPT

> **Important Technical Reality:** Hosting Markdown files on GitHub Raw URLs does **not** automatically grant a ChatGPT Custom GPT permission to fetch every linked file at runtime. You must choose an explicit retrieval method (uploaded Knowledge files, Action/OpenAPI endpoint, or manual paste). See [integration/chatgpt_custom_gpt_guide.md](integration/chatgpt_custom_gpt_guide.md) and [integration/github_raw_url_guide.md](integration/github_raw_url_guide.md) for exact setup steps.

1. Push this repository to a **public GitHub repository** named `apple-instagram-ai-agent`.
2. Replace `[USERNAME]` in your Custom GPT configuration with your GitHub handle.
3. Paste the entry instructions from [MASTER_INSTRUCTION.md](MASTER_INSTRUCTION.md) into the Custom GPT **Instructions** field.
4. Connect the remaining modules using one of the supported retrieval modes:
   - **Mode A (Static Knowledge Upload — Most Reliable):** Upload key Markdown files (or consolidated bundles) directly into the Custom GPT Knowledge section.
   - **Mode B (Dynamic Retrieval via Action):** Connect a lightweight read-only API/Action returning raw `.md` files by path from `RAW_BASE_URL`.
   - **Mode C (Web-Browsing Reference):** Instruct the agent to fetch `MASTER_INSTRUCTION_URL` only when browsing/fetch capability is explicitly available in the active session.
5. Enable **Image Generation** in the Custom GPT Capabilities panel.
6. Run the acceptance tests defined in [integration/testing_scenarios.md](integration/testing_scenarios.md).

---

## 5. Governance Principles

- **Zero Fabricated Facts:** Never invent Apple prices, discounts, promotions, specs, event dates, store personnel, or customer quotes.
- **Actual Image First:** Prioritize generating the real image rather than returning only a text prompt, unless the user explicitly asks for prompt-only output or image generation is unavailable.
- **Modular Retrieval:** Load only the modules relevant to the active request to protect context budget and reduce instruction conflict.
- **Source Labeling:** Clearly separate (1) verified official facts, (2) user-supplied facts, and (3) provisional creative choices.

---

## 6. Key Documentation Index

- Entry Point & Routing: [MASTER_INSTRUCTION.md](MASTER_INSTRUCTION.md)
- Release History: [CHANGELOG.md](CHANGELOG.md)
- Core Agent Rules: [core/agent_identity.md](core/agent_identity.md), [core/autonomous_execution.md](core/autonomous_execution.md), [core/decision_engine.md](core/decision_engine.md)
- Brand System: [brand/brand_identity.md](brand/brand_identity.md), [brand/visual_identity.md](brand/visual_identity.md)
- Instagram System: [instagram/instagram_feed_system.md](instagram/instagram_feed_system.md), [instagram/feed_dimensions.md](instagram/feed_dimensions.md)
- Product & Brand Safety: [apple_knowledge/product_accuracy.md](apple_knowledge/product_accuracy.md), [apple_knowledge/brand_usage_rules.md](apple_knowledge/brand_usage_rules.md)
- Execution Engine: [image_generation/image_generation_workflow.md](image_generation/image_generation_workflow.md), [image_generation/prompt_engineering.md](image_generation/prompt_engineering.md)
- Deployment & QA: [integration/github_raw_url_guide.md](integration/github_raw_url_guide.md), [integration/chatgpt_custom_gpt_guide.md](integration/chatgpt_custom_gpt_guide.md), [integration/validation_checklist.md](integration/validation_checklist.md), [integration/testing_scenarios.md](integration/testing_scenarios.md)
