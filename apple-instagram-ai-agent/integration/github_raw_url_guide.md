# Integration 01 — GitHub Raw URL Guide

```text
Module:             integration/github_raw_url_guide.md
Layer:              Deployment & Integration
Related Modules:    ../README.md, ../MASTER_INSTRUCTION.md, chatgpt_custom_gpt_guide.md
```

---

## 1. Repository Configuration Variables

Replace these placeholders consistently when hosting on GitHub:

```text
GITHUB_USERNAME        = [USERNAME]
GITHUB_REPOSITORY      = apple-instagram-ai-agent
GITHUB_BRANCH          = main
RAW_BASE_URL           = https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/
MASTER_INSTRUCTION_URL = https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/MASTER_INSTRUCTION.md
```

Example resolved Raw URLs once pushed to a public repository:

```text
https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/README.md
https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/MASTER_INSTRUCTION.md
https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/core/decision_engine.md
https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/content_categories/product_showcase.md
```

---

## 2. Publishing the Repository to GitHub

1. Create a new **public** GitHub repository named `apple-instagram-ai-agent` (private repositories block unauthenticated Raw URL fetches).
2. Download or extract the complete `apple-instagram-ai-agent/` folder structure keeping all nested directories intact.
3. Push files to the `main` branch:

```bash
git init
git add .
git commit -m "chore: initial external markdown knowledge repository v1.0.0"
git branch -M main
git remote add origin https://github.com/[USERNAME]/apple-instagram-ai-agent.git
git push -u origin main
```

4. Verify public raw access in an incognito browser window by opening:
   `https://raw.githubusercontent.com/[USERNAME]/apple-instagram-ai-agent/main/MASTER_INSTRUCTION.md`
   It should display plain Markdown text with HTTP `200 OK`.

> **Publication Honesty Notice:** Do **not** assume this repository is live on GitHub until you actually push it and confirm the Raw URL responds publicly.

---

## 3. Crucial Distinction: Hosting vs. Automatic Retrieval

| Concept | What It Actually Does |
| :--- | :--- |
| **GitHub Raw URL Hosting** | Stores and serves static plain-text `.md` files over HTTPS. |
| **Listing a URL in Instructions** | Gives an agent the *address* of a document—it does **NOT** automatically fetch every linked file in ChatGPT! |
| **Static Knowledge Upload** | Embeds files directly into a Custom GPT's private retrieval index (works reliably offline from GitHub). |
| **Dynamic Action / API Fetch** | Gives a Custom GPT an explicit callable HTTP GET tool to read any `.md` path live from `RAW_BASE_URL`. |

Always pair GitHub Raw URL hosting with an explicit retrieval strategy documented in [chatgpt_custom_gpt_guide.md](chatgpt_custom_gpt_guide.md).

---

## 4. Branch Pinning & Update Safety

- **`main` branch:** Always serves latest updates immediately once pushed (note: GitHub Raw CDN caches briefly for ~5 minutes).
- **Release tags (recommended for stability):** Once tested, tag stable versions (`git tag v1.0.0 && git push --tags`) and optionally pin `RAW_BASE_URL` to `/v1.0.0/` so edits in progress never break a live agent.
