'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { CATEGORY_MATRIX, type CategorySummary } from '@/lib/categories';

interface CategoriesViewProps {
  onOpenModule: (path: string) => void;
}

export default function CategoriesView({ onOpenModule }: CategoriesViewProps) {
  const [riskFilter, setRiskFilter] = useState<'All' | CategorySummary['risk']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORY_MATRIX.filter((cat) => {
      const matchesRisk = riskFilter === 'All' || cat.risk === riskFilter;
      const matchesQuery =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        cat.purpose.toLowerCase().includes(q) ||
        cat.guardrail.toLowerCase().includes(q) ||
        cat.archetype.toLowerCase().includes(q);
      return matchesRisk && matchesQuery;
    });
  }, [riskFilter, query]);

  const riskTextClass = (risk: CategorySummary['risk']) => {
    switch (risk) {
      case 'Critical':
        return 'text-[#b91c1c] font-semibold';
      case 'High':
        return 'text-[#b45309] font-medium';
      case 'Medium':
        return 'text-[#1d4ed8] font-medium';
      default:
        return 'text-[#4b5563]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold text-[#111315] tracking-tight">
              14 Dedicated Instagram Content Categories
            </h2>
            <p className="mt-1 text-sm text-[#6e6e73]">
              Each category maintains its own visual strategy, layout archetype, word budget, and
              anti-fabrication gate. Select any row to inspect the complete Markdown specification.
            </p>
          </div>
          <div className="text-xs text-[#6e6e73] tabular-nums">
            Showing {filtered.length} of {CATEGORY_MATRIX.length} modules
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#f0f2f4]">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f3f4f6] rounded-lg"
            role="group"
            aria-label="Filter by fact-risk level"
          >
            {(['All', 'Critical', 'High', 'Medium', 'Low'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setRiskFilter(level)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  riskFilter === level
                    ? 'bg-white text-[#111315] shadow-xs'
                    : 'text-[#6e6e73] hover:text-[#111315]'
                }`}
              >
                {level === 'All' ? 'All Levels' : `${level} Risk`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#6e6e73] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories or rules..."
              aria-label="Search categories"
              className="w-full pl-8 pr-3 py-2 text-xs bg-[#f5f6f8] border border-transparent focus:border-[#0071e3] focus:bg-white rounded-lg outline-none text-[#111315] placeholder:text-[#6e6e73]"
            />
          </div>
        </div>
      </div>

      {/* Dense Scannable Table */}
      <div className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#e5e7eb] bg-[#fafbfc] text-xs font-semibold text-[#374151]">
                <th className="py-3 pl-5 pr-3 w-12">No.</th>
                <th className="py-3 px-3 min-w-[200px]">Category</th>
                <th className="py-3 px-3 min-w-[210px]">Layout Archetype</th>
                <th className="py-3 px-3 whitespace-nowrap">Fact-Risk Gate</th>
                <th className="py-3 px-3 whitespace-nowrap">Copy Budget</th>
                <th className="py-3 px-3 min-w-[260px]">Primary Anti-Fabrication Rule</th>
                <th className="py-3 pl-3 pr-5 text-right whitespace-nowrap">Spec</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f2f4] text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#6e6e73]">
                    No categories match your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((cat) => (
                  <tr
                    key={cat.id}
                    onClick={() => onOpenModule(cat.path)}
                    className="hover:bg-[#f8fafc] transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 pl-5 pr-3 font-mono text-xs text-[#6e6e73] tabular-nums align-top">
                      {cat.num}
                    </td>
                    <td className="py-3.5 px-3 align-top">
                      <div className="font-semibold text-[#111315] text-[13.5px] group-hover:text-[#0071e3] transition-colors">
                        {cat.name}
                      </div>
                      <div className="text-xs text-[#6e6e73] mt-0.5 leading-relaxed">
                        {cat.purpose}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 align-top">
                      <div className="text-xs font-medium text-[#1f2328]">{cat.archetype}</div>
                      <div className="text-xs text-[#6e6e73] mt-0.5">{cat.polarity}</div>
                    </td>
                    <td className="py-3.5 px-3 align-top whitespace-nowrap">
                      <span className={`text-xs ${riskTextClass(cat.risk)}`}>{cat.risk}</span>
                    </td>
                    <td className="py-3.5 px-3 align-top font-mono text-xs text-[#4b5563] tabular-nums whitespace-nowrap">
                      {cat.wordBudget}
                    </td>
                    <td className="py-3.5 px-3 align-top text-xs text-[#4b5563] leading-relaxed">
                      {cat.guardrail}
                    </td>
                    <td className="py-3.5 pl-3 pr-5 align-top text-right whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0071e3] group-hover:underline">
                        Open
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
