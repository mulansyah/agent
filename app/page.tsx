import RepoStudio from '@/components/RepoStudio';
import { getRepoManifest, readRepoFile } from '@/lib/repo';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const manifest = getRepoManifest();
  const initialPath = 'MASTER_INSTRUCTION.md';
  const initialFile = readRepoFile(initialPath);

  return (
    <RepoStudio
      initialManifest={manifest}
      initialFilePath={initialPath}
      initialFileContent={initialFile?.content ?? '# MASTER_INSTRUCTION.md\n\nUnable to load file.'}
    />
  );
}
