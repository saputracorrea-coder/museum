const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const extract = require('extract-zip');

const root = process.cwd();
const archive = path.join(root, 'ww1-museum.zip');
const ignored = new Set(['node_modules', '.next', '.git', '.vercel']);

async function findAppRoot(directory, depth = 0) {
  if (depth > 6) return null;

  try {
    await fs.access(path.join(directory, 'app', 'page.tsx'));
    return directory;
  } catch {}

  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || ignored.has(entry.name)) continue;
    const found = await findAppRoot(path.join(directory, entry.name), depth + 1);
    if (found) return found;
  }
  return null;
}

async function copySource(source, destination) {
  const entries = await fs.readdir(source, { withFileTypes: true });
  for (const entry of entries) {
    if (ignored.has(entry.name) || entry.name === 'package.json' || entry.name.startsWith('package-lock')) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      await fs.mkdir(to, { recursive: true });
      await copySource(from, to);
    } else if (entry.isFile()) {
      await fs.copyFile(from, to);
    }
  }
}

async function main() {
  try {
    await fs.access(path.join(root, 'app', 'page.tsx'));
    console.log('Next.js app source already exists; skipping archive extraction.');
    return;
  } catch {}

  try {
    await fs.access(archive);
  } catch {
    throw new Error('Missing app/page.tsx and ww1-museum.zip; cannot prepare the Next.js app.');
  }

  const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'museum-source-'));
  try {
    await extract(archive, { dir: temporaryDirectory });
    const sourceRoot = await findAppRoot(temporaryDirectory);
    if (!sourceRoot) {
      throw new Error('Could not find app/page.tsx inside ww1-museum.zip.');
    }
    await copySource(sourceRoot, root);
    console.log('Prepared Next.js app source from ww1-museum.zip.');
  } finally {
    await fs.rm(temporaryDirectory, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
