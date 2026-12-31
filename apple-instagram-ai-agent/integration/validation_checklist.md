# Integration 03 — Repository Validation Checklist

```text
Module:             integration/validation_checklist.md
Layer:              Quality Assurance & Governance
Related Modules:    testing_scenarios.md, ../MASTER_INSTRUCTION.md
```

---

## 1. Structural Completeness Audit

Verify all required repository directories and files exist with meaningful, non-stub content:

- [ ] **Root (3):** `README.md`, `MASTER_INSTRUCTION.md`, `CHANGELOG.md`
- [ ] **Core (4):** `agent_identity.md`, `agent_behavior.md`, `autonomous_execution.md`, `decision_engine.md`
- [ ] **Brand (6):** `brand_identity.md`, `brand_positioning.md`, `visual_identity.md`, `brand_voice.md`, `color_guidelines.md`, `typography_guidelines.md`
- [ ] **Instagram (5):** `instagram_feed_system.md`, `content_strategy.md`, `feed_dimensions.md`, `layout_composition.md`, `visual_consistency.md`
- [ ] **Content Categories (14):** `educational.md`, `informative.md`, `promotional.md`, `product_showcase.md`, `inspirational.md`, `entertainment.md`, `engagement.md`, `behind_the_scenes.md`, `testimonial_review.md`, `brand_awareness.md`, `storytelling.md`, `event_announcement.md`, `community.md`, `tips_recommendations.md`
- [ ] **Apple Knowledge (4):** `product_knowledge.md`, `product_visual_guidelines.md`, `product_accuracy.md`, `brand_usage_rules.md`
- [ ] **Image Generation (7):** `image_generation_workflow.md`, `prompt_engineering.md`, `art_direction.md`, `photography_guidelines.md`, `lighting_and_camera.md`, `visual_composition.md`, `image_quality_control.md`
- [ ] **Workflows (4):** `single_image_workflow.md`, `carousel_workflow.md`, `promotional_workflow.md`, `product_showcase_workflow.md`
- [ ] **Templates (3):** `creative_brief.md`, `image_prompt_template.md`, `quality_checklist.md`
- [ ] **Integration & QA (4):** `github_raw_url_guide.md`, `chatgpt_custom_gpt_guide.md`, `validation_checklist.md`, `testing_scenarios.md`

**Total Minimum Expected Modules:** `54` complete Markdown files.

---

## 2. Content & Governance Quality Checks

- [ ] Zero empty placeholder files or `"TODO: add guidelines here"` stubs.
- [ ] Every Markdown file clearly states its module path, role, and related links.
- [ ] No fabricated official Apple corporate brand books, confidential policies, or live prices hardcoded as fact.
- [ ] Provisional visual defaults are explicitly labeled as **provisional**.
- [ ] All 14 categories define **distinct** visual strategies, layout archetypes, typography cues, and anti-patterns.
- [ ] Default format consistently specifies `1080 × 1350 px` (`4:5` portrait).
- [ ] All internal relative Markdown links resolve cleanly to real files in the repository (zero dead links).
- [ ] `RAW_BASE_URL` uses consistent configurable variables (`[USERNAME]`, `apple-instagram-ai-agent`, `main`).
- [ ] Documentation distinguishes **GitHub Raw URL hosting** from **actual ChatGPT retrieval mechanisms**.
- [ ] Architecture permits adding new categories or brand assets without restructuring existing directories.

---

## 3. Release Sign-Off Gate

Run this check before pushing any new version tag to GitHub:
1. Automated link check reports **0 broken internal links**.
2. File depth check confirms every `.md` file contains substantive operational guidance.
3. `CHANGELOG.md` updated with version number and concise summary.
4. At least 5 core scenarios from [testing_scenarios.md](testing_scenarios.md) tested on the live Custom GPT.
