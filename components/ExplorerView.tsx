'use client';

import React, { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Folder,
  Link2,
  Search,
} from 'lucide-react';
import type { RepoFileMeta, RepoManifest } from '@/lib/repo';

interface ExplorerViewProps {
  manifest: RepoManifest;
  selectedPath: string;
  content: string;
  loading: boolean;
  onSelectFile: (path: string) => void;
  rawBaseUrl: string;
  configQuery: string;
}

function resolveRelativeMdPath(currentFile: string, href: string): string | null {
  if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
    return null;
  }
  if (!href.endsWith('.md')) return null;
  const baseParts = currentFile.split('/').slice(0, -1);
  const relParts = href.split('/');
  const stack = [...baseParts];
  for (const part of relParts) {
    if (part === '.' || part === '') continue;
    if (part === '..') stack.pop();
    else stack.push(part);
  }
  return stack.join('/');
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export default function ExplorerView({
  manifest,
  selectedPath,
  content,
  loading,
  onSelectFile,
  rawBaseUrl,
  configQuery,
}: ExplorerViewProps) {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'rendered' | 'raw'>('rendered');
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const f of manifest.folders) {
      initial[f.key] = true;
    }
    return initial;
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedMeta: RepoFileMeta | undefined = useMemo(
    () => manifest.files.find((f) => f.path === selectedPath),
    [manifest.files, selectedPath]
  );

  const filteredFolders = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return manifest.folders;
    return manifest.folders
      .map((folder) => ({
        ...folder,
        files: folder.files.filter(
          (f) =>
            f.path.toLowerCase().includes(q) ||
            f.title.toLowerCase().includes(q) ||
            f.name.toLowerCase().includes(q)
        ),
      }))
      .filter((folder) => folder.files.length > 0);
  }, [manifest.folders, search]);

  const toggleFolder = (key: string) => {
    setOpenFolders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const downloadSingleFile = () => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = selectedPath.split('/').pop() ?? 'module.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resolvedGitHubRawUrl = `${rawBaseUrl}${selectedPath}`;
  const liveLocalRawUrl = `/api/repo/raw/${selectedPath}${configQuery}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6 items-start">
      {/* Left Sidebar File Tree */}
      <aside className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden lg:sticky lg:top-[84px]">
        <div className="p-3 border-b border-[#eceff2]">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#6e6e73] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter 54 modules..."
              aria-label="Filter repository modules"
              className="w-full pl-8 pr-3 py-2 text-xs bg-[#f5f6f8] border border-transparent focus:border-[#0071e3] focus:bg-white rounded-lg outline-none text-[#111315] placeholder:text-[#6e6e73] transition-colors"
            />
          </div>
        </div>

        <nav className="max-h-[70vh] overflow-y-auto p-2 space-y-1" aria-label="Repository files">
          {filteredFolders.length === 0 ? (
            <div className="px-3 py-8 text-center text-xs text-[#6e6e73]">
              No Markdown modules match &ldquo;{search}&rdquo;.
            </div>
          ) : (
            filteredFolders.map((folder) => {
              const isOpen = search.trim().length > 0 || openFolders[folder.key] !== false;
              return (
                <div key={folder.key} className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => toggleFolder(folder.key)}
                    className="w-full flex items-center justify-between gap-2 px-2 py-1.5 text-left rounded-md hover:bg-[#f5f6f8] transition-colors"
                  >
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-[#374151] min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#6e6e73] shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#6e6e73] shrink-0" />
                      )}
                      <Folder className="w-3.5 h-3.5 text-[#6e6e73] shrink-0" />
                      <span className="truncate">{folder.label}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#6e6e73] tabular-nums shrink-0">
                      {folder.files.length}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-4 space-y-0.5">
                      {folder.files.map((file) => {
                        const active = file.path === selectedPath;
                        return (
                          <button
                            key={file.path}
                            type="button"
                            onClick={() => onSelectFile(file.path)}
                            className={`w-full flex items-center gap-2 px-2.5 py-1.5 text-left rounded-md text-xs transition-colors ${
                              active
                                ? 'bg-[#eef5fd] text-[#0058b0] font-medium'
                                : 'text-[#4b5563] hover:bg-[#f5f6f8] hover:text-[#111315]'
                            }`}
                          >
                            <FileText
                              className={`w-3.5 h-3.5 shrink-0 ${
                                active ? 'text-[#0071e3]' : 'text-[#9ca3af]'
                              }`}
                            />
                            <span className="truncate font-mono text-[11.5px]">{file.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>
      </aside>

      {/* Main Markdown Reader */}
      <div className="bg-white border border-[#e5e7eb] rounded-xl overflow-hidden min-w-0">
        {/* Document Header Toolbar */}
        <div className="px-6 py-4 border-b border-[#eceff2] flex flex-col gap-3">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="font-mono text-xs text-[#6e6e73] truncate">{selectedPath}</div>
              {selectedMeta && (
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6e6e73] tabular-nums">
                  <span>{selectedMeta.words.toLocaleString()} words</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedMeta.lines.toLocaleString()} lines</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatBytes(selectedMeta.bytes)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedMeta.outgoingLinks.length} links out</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedMeta.incomingLinks.length} backlinks</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Segmented Mode Control */}
              <div
                className="flex items-center p-0.5 bg-[#f3f4f6] rounded-lg"
                role="group"
                aria-label="Document view mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('rendered')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'rendered'
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#6e6e73] hover:text-[#111315]'
                  }`}
                >
                  Rendered
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('raw')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'raw'
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#6e6e73] hover:text-[#111315]'
                  }`}
                >
                  Raw Source
                </button>
              </div>

              <button
                type="button"
                onClick={() => copyText('content', content)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111315] bg-white border border-[#d1d5db] hover:bg-[#f5f6f8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {copiedKey === 'content' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy MD</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => copyText('url', resolvedGitHubRawUrl)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111315] bg-white border border-[#d1d5db] hover:bg-[#f5f6f8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {copiedKey === 'url' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                    <span>URL Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Raw URL</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={downloadSingleFile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111315] bg-white border border-[#d1d5db] hover:bg-[#f5f6f8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>.md</span>
              </button>

              <a
                href={liveLocalRawUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0071e3] hover:text-[#0058b0] transition-colors whitespace-nowrap shrink-0"
                title="Open live raw Markdown response served by this app"
              >
                <span>Open Raw</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 min-h-[520px]">
          {loading ? (
            <div className="space-y-4 animate-pulse max-w-2xl">
              <div className="h-8 w-2/3 bg-[#eceff2] rounded" />
              <div className="h-4 w-full bg-[#f3f4f6] rounded" />
              <div className="h-4 w-5/6 bg-[#f3f4f6] rounded" />
              <div className="h-28 w-full bg-[#f3f4f6] rounded mt-6" />
              <div className="h-4 w-4/6 bg-[#f3f4f6] rounded" />
            </div>
          ) : viewMode === 'rendered' ? (
            <article className="repo-prose">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({ href, children }) => {
                    const target = resolveRelativeMdPath(selectedPath, href ?? '');
                    if (target && manifest.files.some((f) => f.path === target)) {
                      return (
                        <button
                          type="button"
                          onClick={() => onSelectFile(target)}
                          className="text-[#0071e3] hover:text-[#0058b0] underline underline-offset-2 font-medium cursor-pointer text-left"
                        >
                          {children}
                        </button>
                      );
                    }
                    return (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {content}
              </ReactMarkdown>
            </article>
          ) : (
            <pre className="bg-[#111318] text-[#e6edf3] p-5 rounded-lg overflow-x-auto text-xs leading-6 font-mono border border-[#1f242c]">
              <code>{content}</code>
            </pre>
          )}
        </div>

        {/* Cross-reference footer strip */}
        {selectedMeta &&
          (selectedMeta.outgoingLinks.length > 0 || selectedMeta.incomingLinks.length > 0) && (
            <div className="px-6 py-5 bg-[#fafbfc] border-t border-[#eceff2] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-semibold text-[#111315] mb-2">
                  References ({selectedMeta.outgoingLinks.length})
                </h3>
                {selectedMeta.outgoingLinks.length === 0 ? (
                  <p className="text-xs text-[#6e6e73]">No outgoing internal links.</p>
                ) : (
                  <ul className="space-y-1">
                    {selectedMeta.outgoingLinks.map((target) => (
                      <li key={target}>
                        <button
                          type="button"
                          onClick={() => onSelectFile(target)}
                          className="font-mono text-xs text-[#0071e3] hover:text-[#0058b0] hover:underline text-left"
                        >
                          {target}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#111315] mb-2">
                  Referenced By ({selectedMeta.incomingLinks.length})
                </h3>
                {selectedMeta.incomingLinks.length === 0 ? (
                  <p className="text-xs text-[#6e6e73]">No incoming internal backlinks yet.</p>
                ) : (
                  <ul className="space-y-1">
                    {selectedMeta.incomingLinks.map((source) => (
                      <li key={source}>
                        <button
                          type="button"
                          onClick={() => onSelectFile(source)}
                          className="font-mono text-xs text-[#0071e3] hover:text-[#0058b0] hover:underline text-left"
                        >
                          {source}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
