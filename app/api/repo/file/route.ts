import { NextRequest, NextResponse } from 'next/server';
import { getRepoManifest, readRepoFile } from '@/lib/repo';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const pathParam = req.nextUrl.searchParams.get('path') ?? 'MASTER_INSTRUCTION.md';
  const username = req.nextUrl.searchParams.get('username') ?? undefined;
  const repository = req.nextUrl.searchParams.get('repo') ?? undefined;
  const branch = req.nextUrl.searchParams.get('branch') ?? undefined;

  const file = readRepoFile(pathParam, { username, repository, branch });
  if (!file) {
    return NextResponse.json({ error: 'Markdown module not found.' }, { status: 404 });
  }

  const manifest = getRepoManifest();
  const meta = manifest.files.find((f) => f.path === file.path) ?? null;

  return NextResponse.json({
    ...file,
    meta,
  });
}
