#!/usr/bin/env node
/**
 * Pre-build content check.
 * Fails if committed content still contains private vault leftovers
 * or contact links that should not ship with the site.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['src', 'docs', 'public', 'scripts'];
const SCAN_FILES = ['README.md', 'astro.config.mjs', 'package.json'];
const SKIP_DIR_NAMES = new Set(['node_modules', 'dist', '.astro', '.git']);
const TEXT_EXT = new Set([
	'.md',
	'.mdx',
	'.astro',
	'.ts',
	'.js',
	'.mjs',
	'.css',
	'.json',
	'.yml',
	'.yaml',
	'.html',
	'.svg',
	'.txt',
]);

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const TELEGRAM = /(?:https?:\/\/)?(?:t\.me|telegram\.me|telegram\.org)\/\S+/i;
const WIKILINK = /!?\[\[[^\]]+\]\]/;
const VAULT_KEYS = [
	'aliases',
	'cssclass',
	'cssclasses',
	'publish',
	'created',
	'updated',
	'vault',
	'obsidian',
	'banner',
	'cover',
	'permalink',
	'source_vault',
	'vault_path',
];

const findings = [];

function rel(file) {
	return path.relative(ROOT, file);
}

async function walk(dir, files = []) {
	let entries;
	try {
		entries = await readdir(dir, { withFileTypes: true });
	} catch (error) {
		if (error && error.code === 'ENOENT') return files;
		throw error;
	}
	for (const entry of entries) {
		if (SKIP_DIR_NAMES.has(entry.name)) continue;
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			await walk(full, files);
		} else if (entry.isFile()) {
			files.push(full);
		}
	}
	return files;
}

function checkFrontmatter(file, text) {
	if (!file.endsWith('.md') && !file.endsWith('.mdx')) return;
	if (!text.startsWith('---')) return;
	const end = text.indexOf('\n---', 3);
	if (end === -1) return;
	const block = text.slice(3, end);
	for (const key of VAULT_KEYS) {
		const pattern = new RegExp(`^${key}\\s*:`, 'im');
		if (pattern.test(block)) {
			findings.push(`${rel(file)}: leftover vault frontmatter key "${key}"`);
		}
	}
}

function checkText(file, text) {
	const lines = text.split(/\r?\n/);
	lines.forEach((line, index) => {
		const n = index + 1;
		if (EMAIL.test(line)) findings.push(`${rel(file)}:${n}: email address`);
		if (TELEGRAM.test(line)) findings.push(`${rel(file)}:${n}: t.me or telegram link`);
		if (WIKILINK.test(line)) findings.push(`${rel(file)}:${n}: Obsidian wikilink or embed`);
	});
	checkFrontmatter(file, text);
}

const files = [];
for (const dir of SCAN_DIRS) {
	await walk(path.join(ROOT, dir), files);
}
for (const file of SCAN_FILES) {
	const full = path.join(ROOT, file);
	try {
		const info = await stat(full);
		if (info.isFile()) files.push(full);
	} catch (error) {
		if (!error || error.code !== 'ENOENT') throw error;
	}
}

for (const file of files) {
	if (!TEXT_EXT.has(path.extname(file))) continue;
	if (path.basename(file) === 'check-content.mjs') continue;
	const text = await readFile(file, 'utf8');
	checkText(file, text);
}

if (findings.length) {
	console.error('Content check failed:\n' + findings.map((item) => `  - ${item}`).join('\n'));
	process.exit(1);
}

console.log(`Content check passed (${files.length} files scanned).`);
