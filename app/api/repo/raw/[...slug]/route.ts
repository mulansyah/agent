import { NextRequest, NextResponse } from 'next/server';
import { readRepoFile } from '@/lib/repo';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await context.params;
  const relPath = slug.join('/');
  const username = req.nextUrl.searchParams.get('username') ?? undefined;
  const repository = req.nextUrl.searchParams.get('repo') ?? undefined;
  const branch = req.nextUrl.searchParams.get('branch') ?? undefined;

  const file = readRepoFile(relPath, { username, repository, branch });
  if (!file) {
    return new NextResponse('Markdown file not found.', { status: 404 });
  }

  return new NextResponse(file.content, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
