'use client';

import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { KNOWLEDGE_BUNDLES } from '@/lib/categories';

interface IntegrationViewProps {
  username: string;
  repository: string;
  branch: string;
  onChangeUsername: (v: string) => void;
  onChangeRepository: (v: string) => void;
  onChangeBranch: (v: string) => void;
  onOpenModule: (path: string) => void;
}

export default function IntegrationView({
  username,
  repository,
  branch,
  onChangeUsername,
  onChangeRepository,
  onChangeBranch,
  onOpenModule,
}: IntegrationViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const safeUser = username.trim() || '[USERNAME]';
  const safeRepo = repository.trim() || 'apple-instagram-ai-agent';
  const safeBranch = branch.trim() || 'main';
  const rawBaseUrl = `https://raw.githubusercontent.com/${safeUser}/${safeRepo}/${safeBranch}/`;
  const masterUrl = `${rawBaseUrl}MASTER_INSTRUCTION.md`;
  const query = `?username=${encodeURIComponent(safeUser)}&repo=${encodeURIComponent(
    safeRepo
  )}&branch=${encodeURIComponent(safeBranch)}`;

  const gptInstructions = `You are the Apple Instagram Autonomous Creative Agent operating in Fully Autonomous Mode for @appletheexchangetrx (Apple Store – The Exchange TRX, Malaysia).

Entry Point: MASTER_INSTRUCTION.md
Repository Base (if Action/fetch is configured): ${rawBaseUrl}

CORE RULES:
1. Follow MASTER_INSTRUCTION.md as your orchestration spine and respect the P1–P7 priority hierarchy.
2. Default output: 1080 × 1350 px (4:5 portrait) Instagram Feed graphic, actually generated using the Image Generation tool (never return prompt-only unless image generation is unavailable or explicitly requested).
3. Classify every brief into 1 of the 14 dedicated content categories (content_categories/*.md) and apply its distinct visual strategy.
4. Retrieve ONLY relevant modules for the active request (core baseline + 1 category + brand/instagram design + apple_knowledge when hardware appears + image_generation + matching workflow).
5. ZERO FABRICATED FACTS: Never invent Apple specs, RM prices, discounts, promotions, event dates/times, staff stories, customer quotes, star ratings, or fake QR codes.
6. Proceed autonomously when sufficient info exists. Ask ONE concise clarifying message ONLY when missing factual info is essential to accuracy (Promo terms, Event date/time/venue, Testimonial quote, real BTS photo confirmation).
7. Never claim an image was generated if no generation tool call succeeded. Never pretend you fetched a remote Markdown URL you could not actually access.
8. Evaluate every generated image against the 10 QC criteria (image_quality_control.md) and fix Critical Defects (up to 2 retries) before final delivery.
9. Clearly separate verified facts, user-supplied facts, and provisional creative assumptions below the delivered image.`;

  const openApiSchema = `openapi: 3.1.0
info:
  title: Apple TRX Repo Raw Reader
  version: 1.0.0
  description: Fetches raw Markdown modules from the public ${safeRepo} repository.
servers:
  - url: https://raw.githubusercontent.com/${safeUser}/${safeRepo}/${safeBranch}
paths:
  /{path}:
    get:
      operationId: getMarkdownModule
      summary: Read a Markdown file from the repository
      parameters:
        - name: path
          in: path
          required: true
          description: Relative file path such as MASTER_INSTRUCTION.md or content_categories/educational.md
          schema:
            type: string
      responses:
        "200":
          description: Raw Markdown file contents
          content:
            text/plain:
              schema:
                type: string`;

  const gitCommands = `git init
git add .
git commit -m "chore: initial external markdown knowledge repository v1.0.0"
git branch -M ${safeBranch}
git remote add origin https://github.com/${safeUser}/${safeRepo}.git
git push -u origin ${safeBranch}`;

  const copyBlock = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Raw URL Configurator */}
      <section className="bg-white border border-[#e5e7eb] rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold text-[#111315] tracking-tight">
              GitHub Raw URL &amp; Custom GPT Configurator
            </h2>
            <p className="mt-1 text-sm text-[#6e6e73]">
              Enter your GitHub handle to resolve every Raw URL, Custom GPT Instruction snippet,
              OpenAPI Action schema, and downloadable archive automatically. Hosting on GitHub does
              not grant ChatGPT automatic fetch access—choose Mode A (Knowledge Bundles) or Mode B
              (OpenAPI Action) below.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={`/api/repo/zip${query}&mode=full`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0058b0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Full Repo ZIP (54 .md)</span>
            </a>
            <a
              href={`/api/repo/zip${query}&mode=bundled`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#111315] bg-white border border-[#d1d5db] hover:bg-[#f5f6f8] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>GPT Knowledge Bundles (8 .md)</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#f0f2f4]">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#374151]">GitHub Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => onChangeUsername(e.target.value)}
              placeholder="[USERNAME]"
              className="w-full px-3 py-2 text-sm font-mono bg-[#f5f6f8] border border-[#e5e7eb] focus:border-[#0071e3] focus:bg-white rounded-lg outline-none text-[#111315]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#374151]">Repository Name</span>
            <input
              type="text"
              value={repository}
              onChange={(e) => onChangeRepository(e.target.value)}
              placeholder="apple-instagram-ai-agent"
              className="w-full px-3 py-2 text-sm font-mono bg-[#f5f6f8] border border-[#e5e7eb] focus:border-[#0071e3] focus:bg-white rounded-lg outline-none text-[#111315]"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#374151]">Branch</span>
            <input
              type="text"
              value={branch}
              onChange={(e) => onChangeBranch(e.target.value)}
              placeholder="main"
              className="w-full px-3 py-2 text-sm font-mono bg-[#f5f6f8] border border-[#e5e7eb] focus:border-[#0071e3] focus:bg-white rounded-lg outline-none text-[#111315]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 bg-[#f8f9fa] border border-[#e5e7eb] rounded-lg space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#374151]">RAW_BASE_URL</span>
              <button
                type="button"
                onClick={() => copyBlock('base', rawBaseUrl)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] hover:text-[#0058b0]"
              >
                {copiedKey === 'base' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'base' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="font-mono text-xs text-[#111315] break-all">{rawBaseUrl}</div>
          </div>

          <div className="p-4 bg-[#f8f9fa] border border-[#e5e7eb] rounded-lg space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#374151]">MASTER_INSTRUCTION_URL</span>
              <button
                type="button"
                onClick={() => copyBlock('master', masterUrl)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] hover:text-[#0058b0]"
              >
                {copiedKey === 'master' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'master' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="font-mono text-xs text-[#111315] break-all">{masterUrl}</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6e6e73]">
          <button
            type="button"
            onClick={() => onOpenModule('integration/github_raw_url_guide.md')}
            className="text-[#0071e3] hover:underline inline-flex items-center gap-1"
          >
            <span>Open GitHub Raw URL Guide</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenModule('integration/chatgpt_custom_gpt_guide.md')}
            className="text-[#0071e3] hover:underline inline-flex items-center gap-1"
          >
            <span>Open Custom GPT Setup Guide</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </section>

      {/* Two Integration Modes Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Custom GPT Instructions */}
        <section className="bg-white border border-[#e5e7eb] rounded-xl p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#111315]">
                Custom GPT Instructions Block
              </h3>
              <p className="text-xs text-[#6e6e73] mt-0.5">
                Paste into Configure → Instructions and toggle Image Generation ON.
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyBlock('gpt', gptInstructions)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111315] bg-white border border-[#d1d5db] hover:bg-[#f5f6f8] rounded-lg whitespace-nowrap shrink-0"
            >
              {copiedKey === 'gpt' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="bg-[#111318] text-[#e6edf3] p-4 rounded-lg text-xs font-mono leading-5 overflow-x-auto max-h-[360px]">
            <code>{gptInstructions}</code>
          </pre>
        </section>

        {/* OpenAPI Action YAML */}
        <section className="bg-white border border-[#e5e7eb] rounded-xl p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#111315]">
                Mode B — OpenAPI 3.1 Action Schema
              </h3>
              <p className="text-xs text-[#6e6e73] mt-0.5">
                Optional live fetcher for public GitHub repositories (Auth: None).
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyBlock('openapi', openApiSchema)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111315] bg-white border border-[#d1d5db] hover:bg-[#f5f6f8] rounded-lg whitespace-nowrap shrink-0"
            >
              {copiedKey === 'openapi' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="bg-[#111318] text-[#e6edf3] p-4 rounded-lg text-xs font-mono leading-5 overflow-x-auto max-h-[360px]">
            <code>{openApiSchema}</code>
          </pre>
        </section>
      </div>

      {/* Mode A Knowledge Bundle Map + Git Push */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6">
        <section className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#eceff2] flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#111315]">
                Mode A — 8 Bundled Knowledge Uploads
              </h3>
              <p className="text-xs text-[#6e6e73] mt-0.5">
                Consolidates all 54 modules to stay cleanly under Custom GPT Knowledge file limits.
              </p>
            </div>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#eceff2] bg-[#fafbfc] font-semibold text-[#374151]">
                <th className="py-2.5 pl-6 pr-3">Bundle File</th>
                <th className="py-2.5 px-3">Included Layer</th>
                <th className="py-2.5 pl-3 pr-6 text-right">Files</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f2f4]">
              {KNOWLEDGE_BUNDLES.map((b) => (
                <tr key={b.bundleFile}>
                  <td className="py-2.5 pl-6 pr-3 font-mono text-[#111315]">{b.bundleFile}</td>
                  <td className="py-2.5 px-3 text-[#4b5563]">{b.label}</td>
                  <td className="py-2.5 pl-3 pr-6 text-right font-mono tabular-nums text-[#6e6e73]">
                    {b.paths.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="bg-white border border-[#e5e7eb] rounded-xl p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-[#111315]">Push to Public GitHub</h3>
            <button
              type="button"
              onClick={() => copyBlock('git', gitCommands)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] hover:text-[#0058b0]"
            >
              {copiedKey === 'git' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'git' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-xs text-[#6e6e73]">
            Extract the downloaded Full Repo ZIP and run these commands inside the folder. Confirm
            the repository is set to <strong>Public</strong> before testing Raw URLs.
          </p>
          <pre className="bg-[#111318] text-[#e6edf3] p-4 rounded-lg text-xs font-mono leading-6 overflow-x-auto">
            <code>{gitCommands}</code>
          </pre>
        </section>
      </div>
    </div>
  );
}
