import { extractToc, type TocItem } from './markdown.js';
import type { Lang } from './i18n/index.js';

export interface ChapterMeta {
	slug: string;
	number: string;
	title: string;
	shortTitle: string;
	summary: string;
	fileName: string;
	category: string;
	toc?: TocItem[];
}

export { CHAPTER_DEFINITIONS, type ChapterDefinition } from './chapters.js';
import { CHAPTER_DEFINITIONS } from './chapters.js';

// Load raw markdown files at build time using Vite's glob import
const markdownModules = import.meta.glob('../../content/**/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

export function getChapters(lang: Lang = 'en'): ChapterMeta[] {
	return CHAPTER_DEFINITIONS.map((def) => {
		const key = `../../content/${lang}/${def.fileName}`;
		const raw = markdownModules[key] ?? '';
		const toc = extractToc(raw);
		return {
			slug: def.slug,
			number: def.number,
			title: def.title[lang],
			shortTitle: def.shortTitle[lang],
			summary: def.summary[lang],
			fileName: def.fileName,
			category: def.category[lang],
			toc
		};
	});
}

// Keep CHAPTERS exported as English default for backward compatibility
export const CHAPTERS: ChapterMeta[] = getChapters('en');

export function getChapterBySlug(
	slug: string,
	lang: Lang = 'en'
): (ChapterMeta & { rawContent: string; toc: TocItem[]; prev: ChapterMeta | null; next: ChapterMeta | null }) | null {
	const chapters = getChapters(lang);
	const index = chapters.findIndex((c) => c.slug === slug);
	if (index === -1) return null;

	const chapter = chapters[index];
	const key = `../../content/${lang}/${chapter.fileName}`;
	const rawContent = markdownModules[key] ?? '';
	const toc = chapter.toc ?? extractToc(rawContent);

	const prev = index > 0 ? chapters[index - 1] : null;
	const next = index < chapters.length - 1 ? chapters[index + 1] : null;

	return {
		...chapter,
		rawContent,
		toc,
		prev,
		next
	};
}

export function getIndexContent(lang: Lang = 'en'): string {
	const key = `../../content/${lang}/INDEX.md`;
	return markdownModules[key] ?? '';
}

export interface SearchEntry {
	slug: string;
	title: string;
	number: string;
	category: string;
	headings: string[];
	excerpt: string;
}

export function buildSearchIndex(lang: Lang = 'en'): SearchEntry[] {
	const chapters = getChapters(lang);
	return chapters.map((ch) => {
		const raw = markdownModules[`../../content/${lang}/${ch.fileName}`] ?? '';
		const headingMatches = raw.match(/^(?:##|###)\s+(.+)$/gm) ?? [];
		const headings = headingMatches.map((h) => h.replace(/^(?:##|###)\s+/, '').trim());
		const cleanBody = raw
			.replace(/^#.+$/gm, '')
			.replace(/```[\s\S]*?```/g, '')
			.replace(/[*_#`[\]()]/g, '')
			.replace(/\s+/g, ' ')
			.trim();
		const excerpt = cleanBody.slice(0, 180) + '...';

		return {
			slug: ch.slug,
			title: ch.title,
			number: ch.number,
			category: ch.category,
			headings,
			excerpt
		};
	});
}
