# Workflow 03 — Promotional Workflow

```text
Module:             workflows/promotional_workflow.md
Layer:              Execution Workflows
Best For:           Category 03 Promotional campaigns, verified offers, trade-in programs, confirmed launches
Related Modules:    ../content_categories/promotional.md, ../apple_knowledge/product_accuracy.md
```

---

## 1. Strict Pre-Flight Verification Gate (Do Not Skip)

Before starting any visual generation, verify every commercial detail supplied by the user:

| Commercial Field | Status Check | Action If Missing |
| :--- | :--- | :--- |
| Product / Service Name | Exact confirmed model or service | Ask before depicting wrong tier |
| Offer / Price / Discount | Verbatim RM figure, %, rebate, or `"No price/offer — launch teaser only"` | **STOP and ask** — never invent |
| Validity Dates / Period | Confirmed start/end dates or ongoing note | Omit dates or ask; never guess |
| Eligibility / Terms | Confirmed caveats (`Terms apply.`, trade-in condition, stock note) | Include calm `Terms apply.` only when confirmed |
| CTA Instruction | User-approved action (`Visit The Exchange TRX`, `Learn more via link in bio`) | Use neutral store-visit or info cue |

---

## 2. Execution Sequence

1. **Gate Check:** If commercial terms are missing, send **one crisp clarifying question** (max 3 bullets) listing exact missing fields—and offer the option to generate an offer-free brand teaser immediately instead.
2. **Product Accuracy Lock:** Retrieve [../apple_knowledge/product_visual_guidelines.md](../apple_knowledge/product_visual_guidelines.md) for the exact device model and finish.
3. **Design Luxury Retail Hierarchy:** Avoid discount-flyer chaos. Let the hero product command 50–65% visual weight with crisp studio lighting and calm clean typography.
4. **Verbatim Copy Verification:** Double-check every digit of any supplied RM price, percentage, or date inside the prompt **before** generating.
5. **Generate `4:5` Image:** Execute generation directly.
6. **Character-by-Character QC:** Audit every single digit, letter, RM symbol, date, and hardware camera lens in Step 08. Any numeric error is an automatic **Critical Defect** requiring immediate regeneration/edit.
7. **Deliver With Clear Disclaimer:** Note exact supplied offer text used and confirm no additional terms were invented.
