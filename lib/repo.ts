import fs from 'node:fs';
import path from 'node:path';

export const REPO_DIR_NAME = 'apple-instagram-ai-agent';
export const REPO_ROOT = path.join(process.cwd(), REPO_DIR_NAME);

export const FOLDER_ORDER = [
  'root',
  'core',
  'brand',
  'instagram',
  'content_categories',
  'apple_knowledge',
  'image_generation',
  'workflows',
  'templates',
  'integration',
] as const;

export const FOLDER_LABELS: Record<string, string> = {
  root: 'Root Entry',
  core: 'Core Governance',
  brand: 'Brand System',
  instagram: 'Instagram System',
  content_categories: 'Content Categories (14)',
  apple_knowledge: 'Apple Knowledge',
  image_generation: 'Image Generation Engine',
  workflows: 'Execution Workflows',
  templates: 'Reusable Templates',
  integration: 'Integration & QA',
};

export const REQUIRED_FILES = [
  'README.md',
  'MASTER_INSTRUCTION.md',
  'CHANGELOG.md',
  'core/agent_identity.md',
  'core/agent_behavior.md',
  'core/autonomous_execution.md',
  'core/decision_engine.md',
  'brand/brand_identity.md',
  'brand/brand_positioning.md',
  'brand/visual_identity.md',
  'brand/brand_voice.md',
  'brand/color_guidelines.md',
  'brand/typography_guidelines.md',
  'instagram/instagram_feed_system.md',
  'instagram/content_strategy.md',
  'instagram/feed_dimensions.md',
  'instagram/layout_composition.md',
  'instagram/visual_consistency.md',
  'content_categories/educational.md',
  'content_categories/informative.md',
  'content_categories/promotional.md',
  'content_categories/product_showcase.md',
  'content_categories/inspirational.md',
  'content_categories/entertainment.md',
  'content_categories/engagement.md',
  'content_categories/behind_the_scenes.md',
  'content_categories/testimonial_review.md',
  'content_categories/brand_awareness.md',
  'content_categories/storytelling.md',
  'content_categories/event_announcement.md',
  'content_categories/community.md',
  'content_categories/tips_recommendations.md',
  'apple_knowledge/product_knowledge.md',
  'apple_knowledge/product_visual_guidelines.md',
  'apple_knowledge/product_accuracy.md',
  'apple_knowledge/brand_usage_rules.md',
  'image_generation/image_generation_workflow.md',
  'image_generation/prompt_engineering.md',
  'image_generation/art_direction.md',
  'image_generation/photography_guidelines.md',
  'image_generation/lighting_and_camera.md',
  'image_generation/visual_composition.md',
  'image_generation/image_quality_control.md',
  'workflows/single_image_workflow.md',
  'workflows/carousel_workflow.md',
  'workflows/promotional_workflow.md',
  'workflows/product_showcase_workflow.md',
  'templates/creative_brief.md',
  'templates/image_prompt_template.md',
  'templates/quality_checklist.md',
  'integration/github_raw_url_guide.md',
  'integration/chatgpt_custom_gpt_guide.md',
  'integration/validation_checklist.md',
  'integration/testing_scenarios.md',
];

export interface RepoFileMeta {
  path: string;
  name: string;
  folder: string;
  title: string;
  words: number;
  lines: number;
  bytes: number;
  outgoingLinks: string[];
  incomingLinks: string[];
  isStub: boolean;
}

export interface BrokenLink {
  from: string;
  href: string;
  resolved: string;
}

export interface RepoAudit {
  totalFiles: number;
  requiredCount: number;
  missingRequired: string[];
  totalWords: number;
  totalLines: number;
  totalBytes: number;
  brokenLinks: BrokenLink[];
  stubFiles: string[];
  linkCount: number;
}

export interface RepoManifest {
  folders: Array<{
    key: string;
    label: string;
    files: RepoFileMeta[];
  }>;
  files: RepoFileMeta[];
  audit: RepoAudit;
}

export interface RepoConfig {
  username: string;
  repository: string;
  branch: string;
}

export function sanitizeRepoConfig(input?: Partial<RepoConfig>): RepoConfig {
  const safe = (v: string | undefined, fallback: string) => {
    const cleaned = (v ?? '').trim().replace(/[^a-zA-Z0-9._-]/g, '');
    return cleaned.length > 0 ? cleaned : fallback;
  };
  return {
    username: safe(input?.username, '[USERNAME]'),
    repository: safe(input?.repository, 'apple-instagram-ai-agent'),
    branch: safe(input?.branch, 'main'),
  };
}

export function applyConfigPlaceholders(content: string, config: RepoConfig): string {
  const rawBase = `https://raw.githubusercontent.com/${config.username}/${config.repository}/${config.branch}/`;
  let out = content;
  if (config.username !== '[USERNAME]') {
    out = out.replaceAll('[USERNAME]', config.username);
  }
  if (config.repository !== 'apple-instagram-ai-agent') {
    out = out.replaceAll('apple-instagram-ai-agent', config.repository);
  }
  if (config.branch !== 'main') {
    out = out.replaceAll(
      `https://raw.githubusercontent.com/${config.username}/${config.repository}/main/`,
      rawBase
    );
    out = out.replaceAll('GITHUB_BRANCH          = main', `GITHUB_BRANCH          = ${config.branch}`);
    out = out.replaceAll('GITHUB_BRANCH = main', `GITHUB_BRANCH = ${config.branch}`);
  }
  return out;
}

export function safeResolveRepoPath(relativePath: string): string | null {
  const normalized = relativePath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!normalized || normalized.includes('..') || !normalized.endsWith('.md')) {
    return null;
  }
  const fullPath = path.resolve(REPO_ROOT, normalized);
  if (!fullPath.startsWith(path.resolve(REPO_ROOT) + path.sep)) {
    return null;
  }
  return fullPath;
}

function collectMarkdownFiles(dir: string, base: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(full, base));
    } else if (entry.name.endsWith('.md')) {
      results.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return results;
}

function extractTitle(content: string, fallback: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function extractLinks(content: string): string[] {
  const links: string[] = [];
  const re = /\[[^\]]+\]\(([^)]+\.md)\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content)) !== null) {
    const href = m[1].trim();
    if (href.startsWith('http') || href.includes('*')) continue;
    links.push(href);
  }
  return links;
}

export function getRepoManifest(): RepoManifest {
  const relPaths = collectMarkdownFiles(REPO_ROOT, REPO_ROOT).sort();
  const pathSet = new Set(relPaths);

  const fileMap = new Map<string, RepoFileMeta>();
  const brokenLinks: BrokenLink[] = [];
  let totalWords = 0;
  let totalLines = 0;
  let totalBytes = 0;
  let linkCount = 0;

  for (const rel of relPaths) {
    const full = path.join(REPO_ROOT, rel);
    const content = fs.readFileSync(full, 'utf8');
    const stat = fs.statSync(full);
    const parts = rel.split('/');
    const folder = parts.length > 1 ? parts[0] : 'root';
    const name = parts[parts.length - 1];
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const lines = content.split(/\r?\n/).length;
    const bytes = stat.size;
    const rawLinks = extractLinks(content);
    const outgoingLinks: string[] = [];

    for (const href of rawLinks) {
      linkCount += 1;
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(rel), href));
      if (pathSet.has(resolved)) {
        if (!outgoingLinks.includes(resolved)) outgoingLinks.push(resolved);
      } else {
        brokenLinks.push({ from: rel, href, resolved });
      }
    }

    totalWords += words;
    totalLines += lines;
    totalBytes += bytes;

    fileMap.set(rel, {
      path: rel,
      name,
      folder,
      title: extractTitle(content, name),
      words,
      lines,
      bytes,
      outgoingLinks,
      incomingLinks: [],
      isStub: words < 120,
    });
  }

  // Populate incoming backlinks
  for (const file of fileMap.values()) {
    for (const target of file.outgoingLinks) {
      const targetMeta = fileMap.get(target);
      if (targetMeta && !targetMeta.incomingLinks.includes(file.path)) {
        targetMeta.incomingLinks.push(file.path);
      }
    }
  }

  const allFiles = Array.from(fileMap.values());
  const stubFiles = allFiles.filter((f) => f.isStub).map((f) => f.path);
  const missingRequired = REQUIRED_FILES.filter((req) => !pathSet.has(req));

  const rootOrder = new Map<string, number>([
    ['README.md', 0],
    ['MASTER_INSTRUCTION.md', 1],
    ['CHANGELOG.md', 2],
  ]);

  const folders = FOLDER_ORDER.map((key) => {
    const files = allFiles
      .filter((f) => f.folder === key)
      .sort((a, b) => {
        if (key === 'root') {
          return (rootOrder.get(a.name) ?? 99) - (rootOrder.get(b.name) ?? 99);
        }
        return a.name.localeCompare(b.name);
      });
    return {
      key,
      label: FOLDER_LABELS[key] ?? key,
      files,
    };
  }).filter((group) => group.files.length > 0);

  return {
    folders,
    files: allFiles,
    audit: {
      totalFiles: allFiles.length,
      requiredCount: REQUIRED_FILES.length,
      missingRequired,
      totalWords,
      totalLines,
      totalBytes,
      brokenLinks,
      stubFiles,
      linkCount,
    },
  };
}

export function readRepoFile(relativePath: string, config?: Partial<RepoConfig>) {
  const full = safeResolveRepoPath(relativePath);
  if (!full || !fs.existsSync(full)) return null;
  const raw = fs.readFileSync(full, 'utf8');
  const resolvedConfig = sanitizeRepoConfig(config);
  return {
    path: relativePath.replace(/^\/+/, ''),
    content: applyConfigPlaceholders(raw, resolvedConfig),
    originalContent: raw,
    bytes: Buffer.byteLength(raw, 'utf8'),
  };
}

