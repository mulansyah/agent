'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download } from 'lucide-react';
import type { RepoManifest } from '@/lib/repo';
import ExplorerView from './ExplorerView';
import CategoriesView from './CategoriesView';
import IntegrationView from './IntegrationView';
import ValidationView from './ValidationView';

type TabKey = 'explorer' | 'categories' | 'integration' | 'validation';

interface RepoStudioProps {
  initialManifest: RepoManifest;
  initialFilePath: string;
  initialFileContent: string;
}

const CONFIG_STORAGE_KEY = 'trx-repo-github-config-v1';

export default function RepoStudio({
  initialManifest,
  initialFilePath,
  initialFileContent,
}: RepoStudioProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('explorer');
  const [selectedPath, setSelectedPath] = useState(initialFilePath);
  const [content, setContent] = useState(initialFileContent);
  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState('');
  const [repository, setRepository] = useState('apple-instagram-ai-agent');
  const [branch, setBranch] = useState('main');

  // Restore saved GitHub Raw URL config after hydration
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(CONFIG_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (typeof parsed.username === 'string') setUsername(parsed.username);
          if (typeof parsed.repository === 'string' && parsed.repository.trim()) {
            setRepository(parsed.repository);
          }
          if (typeof parsed.branch === 'string' && parsed.branch.trim()) {
            setBranch(parsed.branch);
          }
        }
      } catch {
        // Ignore localStorage failure
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CONFIG_STORAGE_KEY,
        JSON.stringify({ username, repository, branch })
      );
    } catch {
      // Ignore localStorage failure
    }
  }, [username, repository, branch]);

  const safeUser = username.trim() || '[USERNAME]';
  const safeRepo = repository.trim() || 'apple-instagram-ai-agent';
  const safeBranch = branch.trim() || 'main';
  const rawBaseUrl = `https://raw.githubusercontent.com/${safeUser}/${safeRepo}/${safeBranch}/`;
  const configQuery = `?username=${encodeURIComponent(safeUser)}&repo=${encodeURIComponent(
    safeRepo
  )}&branch=${encodeURIComponent(safeBranch)}`;

  const fetchFile = useCallback(
    async (filePath: string) => {
      setLoading(true);
      setSelectedPath(filePath);
      try {
        const res = await fetch(
          `/api/repo/file?path=${encodeURIComponent(filePath)}&username=${encodeURIComponent(
            safeUser
          )}&repo=${encodeURIComponent(safeRepo)}&branch=${encodeURIComponent(safeBranch)}`
        );
        if (res.ok) {
          const data = await res.json();
          setContent(data.content);
        }
      } finally {
        setLoading(false);
      }
    },
    [safeUser, safeRepo, safeBranch]
  );

  // Refresh open file when Raw URL config changes after initial mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchFile(selectedPath);
    }, 180);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username, repository, branch]);

  const openModuleInExplorer = (filePath: string) => {
    setActiveTab('explorer');
    void fetchFile(filePath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ key: TabKey; label: string }> = [
    { key: 'explorer', label: 'Explorer' },
    { key: 'categories', label: 'Categories' },
    { key: 'integration', label: 'Integration' },
    { key: 'validation', label: 'Validation' },
  ];

  const { audit } = initialManifest;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#e5e7eb]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => openModuleInExplorer('MASTER_INSTRUCTION.md')}
            className="text-base font-bold tracking-tight text-[#111315] whitespace-nowrap shrink-0 cursor-pointer"
          >
            TRX Creative Repo
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Primary sections"
          >
            {navItems.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#111315]' : 'text-[#6e6e73] hover:text-[#111315]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-[20px] h-[2px] bg-[#0071e3]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={`/api/repo/zip${configQuery}&mode=full`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0071e3] hover:bg-[#0058b0] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download ZIP</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Bar (compact single row) */}
      <div className="md:hidden bg-white border-b border-[#e5e7eb] px-4 py-2 flex items-center gap-1 overflow-x-auto">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setActiveTab(item.key)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              activeTab === item.key
                ? 'bg-[#eef5fd] text-[#0058b0]'
                : 'text-[#6e6e73]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-5 sm:px-8 py-8 space-y-6">
        {/* Compact Editorial Hero Anchor */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#e5e7eb]">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0b0d0f]">
              Apple Instagram Autonomous Creative Agent
            </h1>
            <p className="mt-1.5 text-sm text-[#4b5563]">
              External Markdown knowledge repository for{' '}
              <span className="font-medium text-[#111315]">@appletheexchangetrx</span> — Apple Store
              The Exchange TRX, Malaysia. Ready for GitHub Raw URL hosting and ChatGPT Custom GPT
              integration.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6e6e73] tabular-nums shrink-0">
            <span>{audit.totalFiles} modules</span>
            <span aria-hidden="true">·</span>
            <span>14 categories</span>
            <span aria-hidden="true">·</span>
            <span>{audit.totalWords.toLocaleString()} words</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                audit.brokenLinks.length === 0 ? 'text-[#16a34a] font-medium' : 'text-[#dc2626]'
              }
            >
              {audit.brokenLinks.length} broken links
            </span>
          </div>
        </section>

        {/* Active View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'explorer' && (
              <ExplorerView
                manifest={initialManifest}
                selectedPath={selectedPath}
                content={content}
                loading={loading}
                onSelectFile={fetchFile}
                rawBaseUrl={rawBaseUrl}
                configQuery={configQuery}
              />
            )}
            {activeTab === 'categories' && (
              <CategoriesView onOpenModule={openModuleInExplorer} />
            )}
            {activeTab === 'integration' && (
              <IntegrationView
                username={username}
                repository={repository}
                branch={branch}
                onChangeUsername={setUsername}
                onChangeRepository={setRepository}
                onChangeBranch={setBranch}
                onOpenModule={openModuleInExplorer}
              />
            )}
            {activeTab === 'validation' && (
              <ValidationView manifest={initialManifest} onOpenModule={openModuleInExplorer} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e5e7eb] bg-white mt-12">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6e6e73]">
          <span>
            Independent creative knowledge repository · Provisional visual guidelines clearly
            labeled · Not official Apple corporate documentation.
          </span>
          <span className="font-mono">apple-instagram-ai-agent · v1.0.0</span>
        </div>
      </footer>
    </div>
  );
}
