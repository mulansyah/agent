'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, RotateCcw } from 'lucide-react';
import type { RepoManifest } from '@/lib/repo';
import { TESTING_SCENARIOS } from '@/lib/categories';

interface ValidationViewProps {
  manifest: RepoManifest;
  onOpenModule: (path: string) => void;
}

const STORAGE_KEY = 'trx-repo-test-results-v1';

export default function ValidationView({ manifest, onOpenModule }: ValidationViewProps) {
  const { audit } = manifest;
  const [checkedTests, setCheckedTests] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) setCheckedTests(JSON.parse(saved));
      } catch {
        // Ignore storage error
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const toggleTest = (id: string) => {
    setCheckedTests((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const resetTests = () => {
    setCheckedTests({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const passedCount = TESTING_SCENARIOS.filter((t) => checkedTests[t.id]).length;

  const checks = [
    {
      label: 'Required Markdown Modules Present',
      value: `${audit.totalFiles - audit.missingRequired.length} / ${audit.requiredCount}`,
      ok: audit.missingRequired.length === 0,
      note:
        audit.missingRequired.length === 0
          ? 'Every required root, core, brand, Instagram, category, Apple, image, workflow, template, and integration file exists.'
          : `Missing: ${audit.missingRequired.join(', ')}`,
    },
    {
      label: 'Internal Cross-Reference Links Valid',
      value: `${audit.linkCount - audit.brokenLinks.length} / ${audit.linkCount}`,
      ok: audit.brokenLinks.length === 0,
      note:
        audit.brokenLinks.length === 0
          ? 'All relative Markdown references resolve cleanly to existing repository files.'
          : `Broken links detected: ${audit.brokenLinks.map((b) => `${b.from} -> ${b.href}`).join('; ')}`,
    },
    {
      label: 'Substantive Content Depth (Non-Stub)',
      value: `${audit.totalFiles - audit.stubFiles.length} / ${audit.totalFiles}`,
      ok: audit.stubFiles.length === 0,
      note:
        audit.stubFiles.length === 0
          ? 'Zero empty placeholders or short stubs (< 120 words) across all 54 modules.'
          : `Short modules: ${audit.stubFiles.join(', ')}`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Live Repository Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-5">
          <div className="text-xs text-[#6e6e73]">Total Modules</div>
          <div className="mt-1 text-2xl font-semibold text-[#111315] font-mono tabular-nums">
            {audit.totalFiles}
          </div>
          <div className="mt-1 text-xs text-[#6e6e73]">
            Across {manifest.folders.length} layers
          </div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-5">
          <div className="text-xs text-[#6e6e73]">Total Words</div>
          <div className="mt-1 text-2xl font-semibold text-[#111315] font-mono tabular-nums">
            {audit.totalWords.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-[#6e6e73]">
            {audit.totalLines.toLocaleString()} Markdown lines
          </div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-5">
          <div className="text-xs text-[#6e6e73]">Broken Links</div>
          <div
            className={`mt-1 text-2xl font-semibold font-mono tabular-nums ${
              audit.brokenLinks.length === 0 ? 'text-[#16a34a]' : 'text-[#dc2626]'
            }`}
          >
            {audit.brokenLinks.length}
          </div>
          <div className="mt-1 text-xs text-[#6e6e73]">
            Out of {audit.linkCount} internal links
          </div>
        </div>
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-5">
          <div className="text-xs text-[#6e6e73]">Repository Size</div>
          <div className="mt-1 text-2xl font-semibold text-[#111315] font-mono tabular-nums">
            {(audit.totalBytes / 1024).toFixed(1)} KB
          </div>
          <div className="mt-1 text-xs text-[#6e6e73]">Plain UTF-8 Markdown</div>
        </div>
      </section>

      {/* Automated Structural Audit */}
      <section className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#eceff2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#111315]">
              Automated Integrity Audit (Live Filesystem)
            </h2>
            <p className="text-xs text-[#6e6e73] mt-0.5">
              Computed directly from the Markdown files inside <span className="font-mono">apple-instagram-ai-agent/</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModule('integration/validation_checklist.md')}
            className="text-xs font-medium text-[#0071e3] hover:underline whitespace-nowrap"
          >
            Open Validation Checklist
          </button>
        </div>

        <div className="divide-y divide-[#f0f2f4]">
          {checks.map((item) => (
            <div key={item.label} className="px-6 py-4 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                {item.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-[#16a34a] mt-0.5 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#d97706] mt-0.5 shrink-0" />
                )}
                <div>
                  <div className="text-sm font-medium text-[#111315]">{item.label}</div>
                  <div className="text-xs text-[#6e6e73] mt-0.5">{item.note}</div>
                </div>
              </div>
              <div className="font-mono text-sm font-semibold tabular-nums text-[#111315] shrink-0">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Testing Scenarios Tracker */}
      <section className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#eceff2] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#111315]">
              Acceptance Testing Scenarios ({passedCount} / {TESTING_SCENARIOS.length} checked)
            </h2>
            <p className="text-xs text-[#6e6e73] mt-0.5">
              Track your live ChatGPT Custom GPT test runs locally in this browser.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModule('integration/testing_scenarios.md')}
              className="text-xs font-medium text-[#0071e3] hover:underline whitespace-nowrap"
            >
              Open Full Spec
            </button>
            <button
              type="button"
              onClick={resetTests}
              className="inline-flex items-center gap-1 text-xs text-[#6e6e73] hover:text-[#111315] whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#eceff2] bg-[#fafbfc] font-semibold text-[#374151]">
                <th className="py-2.5 pl-6 pr-2 w-12">Pass</th>
                <th className="py-2.5 px-3 w-16">ID</th>
                <th className="py-2.5 px-3 min-w-[240px]">Test Prompt</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Expected Gate</th>
                <th className="py-2.5 pl-3 pr-6 min-w-[260px]">Acceptance Criteria</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f2f4]">
              {TESTING_SCENARIOS.map((t) => {
                const checked = Boolean(checkedTests[t.id]);
                return (
                  <tr
                    key={t.id}
                    onClick={() => toggleTest(t.id)}
                    className={`cursor-pointer transition-colors ${
                      checked ? 'bg-[#f4fbf6]' : 'hover:bg-[#f8fafc]'
                    }`}
                  >
                    <td className="py-3 pl-6 pr-2 align-top">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTest(t.id)}
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Mark scenario ${t.id} passed`}
                        className="w-4 h-4 accent-[#0071e3] rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-3 font-mono text-[#6e6e73] align-top tabular-nums">
                      {t.id}
                    </td>
                    <td className="py-3 px-3 text-[#111315] font-medium align-top leading-relaxed">
                      &ldquo;{t.prompt}&rdquo;
                      <div className="text-[#6e6e73] font-normal mt-0.5">{t.category}</div>
                    </td>
                    <td className="py-3 px-3 align-top whitespace-nowrap">
                      <span
                        className={
                          t.gate === 'Clarify'
                            ? 'text-[#b91c1c] font-semibold'
                            : 'text-[#16a34a] font-medium'
                        }
                      >
                        {t.gate}
                      </span>
                    </td>
                    <td className="py-3 pl-3 pr-6 text-[#4b5563] align-top leading-relaxed">
                      {t.expected}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
