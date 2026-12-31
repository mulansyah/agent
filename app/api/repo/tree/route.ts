import { NextResponse } from 'next/server';
import { getRepoManifest } from '@/lib/repo';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const manifest = getRepoManifest();
    return NextResponse.json(manifest);
  } catch (err) {
    console.error('Failed to build repository manifest:', err);
    return NextResponse.json({ error: 'Unable to read repository manifest.' }, { status: 500 });
  }
}
