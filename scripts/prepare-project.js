const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const extract = require('extract-zip');

const root = process.cwd();
const archive = path.join(root, 'ww1-museum.zip');

async function findAppRoot(directory, depth = 0) {
  if (depth > 8) return null;

  const pageCandidates = [
    path.join(directory, 'app', 'page.tsx'),
    path.join(directory, 'src', 'app', 'page.tsx'),
  ];

  for (const candidate of pageCandidates) {
    try {
      await fs.access(candidate);
      return directory;
    } catch {}
  }

  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (['node_modules', '.next', '.git', '.vercel', 'out', 'build'].includes(entry.name)) continue;

    const found = await findAppRoot(path.join(directory, entry.name), depth + 1);
    if (found) return found;
  }
  return null;
}

async function copyTree(source, destination) {
  await fs.mkdir(destination, { recursive: true });
  const entries = await fs.readdir(source, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name === 'package.json' || entry.name.startsWith('package-lock')) continue;
    if (['node_modules', '.next', '.git', '.vercel', 'out', 'build'].includes(entry.name)) continue;

    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);

    if (entry.isDirectory()) {
      await copyTree(from, to);
    } else if (entry.isFile() || entry.isSymbolicLink()) {
      await fs.mkdir(path.dirname(to), { recursive: true });
      await fs.copyFile(from, to);
    }
  }
}

async function repairKnownImportPaths() {
  const candidates = [
    path.join(root, 'app', 'components', 'ExhibitViewer.tsx'),
  ];

  for (const file of candidates) {
    try {
      let source = await fs.readFile(file, 'utf8');
      let changed = false;

      if (source.includes("from '../../data/exhibits'")) {
        source = source.replaceAll("from '../../data/exhibits'", "from '../data/exhibits'");
        changed = true;
      }
      if (source.includes('from "../../data/exhibits"')) {
        source = source.replaceAll('from "../../data/exhibits"', 'from "../data/exhibits"');
        changed = true;
      }

      if (changed) {
        await fs.writeFile(file, source);
        console.log(`Repaired import path in ${path.relative(root, file)}.`);
      }
    } catch {}
  }
}

async function main() {
  try {
    await fs.access(path.join(root, 'app', 'page.tsx'));
  } catch {
    try {
      await fs.access(archive);
    } catch {
      throw new Error('Missing app/page.tsx and ww1-museum.zip. Cannot prepare the application.');
    }

    const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'museum-source-'));
    try {
      await extract(archive, { dir: temporaryDirectory });
      const sourceRoot = await findAppRoot(temporaryDirectory);
      if (!sourceRoot) throw new Error('ww1-museum.zip does not contain app/page.tsx or src/app/page.tsx.');

      const sourceApp = path.join(sourceRoot, 'app');
      const srcApp = path.join(sourceRoot, 'src', 'app');
      if (await fs.stat(sourceApp).then((value) => value.isDirectory()).catch(() => false)) {
        await copyTree(sourceRoot, root);
      } else if (await fs.stat(srcApp).then((value) => value.isDirectory()).catch(() => false)) {
        await fs.mkdir(path.join(root, 'app'), { recursive: true });
        await copyTree(srcApp, path.join(root, 'app'));
        await copyTree(path.join(sourceRoot, 'public'), path.join(root, 'public')).catch(() => {});
      } else {
        throw new Error('Unsupported Next.js source layout inside ww1-museum.zip.');
      }

      console.log('Prepared Next.js source from ww1-museum.zip.');
    } finally {
      await fs.rm(temporaryDirectory, { recursive: true, force: true });
    }
  }

  await repairKnownImportPaths();
}

main().catch((error) => {
  console.error(`Prepare project failed: ${error.message}`);
  process.exitCode = 1;
});
