import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import {
  applyConfigPlaceholders,
  getRepoManifest,
  readRepoFile,
  sanitizeRepoConfig,
} from '@/lib/repo';
import { KNOWLEDGE_BUNDLES } from '@/lib/categories';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get('mode') === 'bundled' ? 'bundled' : 'full';
  const config = sanitizeRepoConfig({
    username: req.nextUrl.searchParams.get('username') ?? undefined,
    repository: req.nextUrl.searchParams.get('repo') ?? undefined,
    branch: req.nextUrl.searchParams.get('branch') ?? undefined,
  });

  const zip = new JSZip();

  if (mode === 'bundled') {
    const folder = zip.folder('chatgpt-knowledge-bundles');
    for (const bundle of KNOWLEDGE_BUNDLES) {
      const sections: string[] = [
        `# Bundle — ${bundle.label}`,
        `> Consolidated Knowledge upload for ChatGPT Custom GPT (@appletheexchangetrx).`,
        `> Source repository: \`${config.repository}\` (${config.branch})`,
        '',
        '---',
        '',
      ];
      for (const filePath of bundle.paths) {
        const file = readRepoFile(filePath, config);
        if (file) {
          sections.push(`<!-- FILE: ${filePath} -->`, file.content.trim(), '', '---', '');
        }
      }
      folder?.file(bundle.bundleFile, applyConfigPlaceholders(sections.join('\n'), config));
    }
  } else {
    const manifest = getRepoManifest();
    const rootFolder = zip.folder(config.repository);
    for (const item of manifest.files) {
      const file = readRepoFile(item.path, config);
      if (file) {
        rootFolder?.file(item.path, file.content);
      }
    }
  }

  const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  const filename =
    mode === 'bundled'
      ? `${config.repository}-chatgpt-bundles.zip`
      : `${config.repository}.zip`;

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
