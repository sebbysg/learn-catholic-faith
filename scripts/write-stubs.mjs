import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const stubs = [
	{
		slug: 'exploring/start-here',
		audience: 'exploring',
		en: {
			title: 'Start here',
			description: 'A gentle first page for people exploring the Catholic faith.',
		},
		zh: { title: '从这里开始', description: '给探索天主教信仰者的温和起点。' },
	},
	{
		slug: 'exploring/scripture-basics',
		audience: 'exploring',
		en: { title: 'Scripture basics', description: 'Coming soon: how Catholics read the Bible.' },
		zh: { title: '圣经入门', description: '即将推出：天主教徒如何阅读圣经。' },
	},
	{
		slug: 'exploring/the-creed',
		audience: 'exploring',
		en: { title: 'The Creed', description: 'Coming soon: walking through the Creed.' },
		zh: { title: '信经', description: '即将推出：一起阅读信经。' },
	},
	{
		slug: 'exploring/prayer-and-the-rosary',
		audience: 'exploring',
		en: { title: 'Prayer and the Rosary', description: 'Coming soon: prayer and the Rosary.' },
		zh: { title: '祈祷与玫瑰经', description: '即将推出：祈祷与玫瑰经。' },
	},
	{
		slug: 'exploring/the-seven-sacraments',
		audience: 'exploring',
		en: { title: 'The seven sacraments', description: 'Coming soon: the seven sacraments.' },
		zh: { title: '七件圣事', description: '即将推出：七件圣事。' },
	},
	{
		slug: 'exploring/moral-life',
		audience: 'exploring',
		en: { title: 'Moral life', description: 'Coming soon: Catholic moral life.' },
		zh: { title: '伦理生活', description: '即将推出：天主教伦理生活。' },
	},
	{
		slug: 'exploring/common-questions',
		audience: 'exploring',
		en: { title: 'Common questions', description: 'Coming soon: common questions about the faith.' },
		zh: { title: '常见问题', description: '即将推出：信仰常见问题。' },
	},
	{
		slug: 'exploring/saints-and-mary',
		audience: 'exploring',
		en: { title: 'Saints and Mary', description: 'Coming soon: saints and Mary.' },
		zh: { title: '圣人与圣母', description: '即将推出：圣人与圣母。' },
	},
	{
		slug: 'exploring/the-liturgical-year',
		audience: 'exploring',
		en: { title: 'The liturgical year', description: 'Coming soon: the liturgical year.' },
		zh: { title: '礼仪年', description: '即将推出：礼仪年。' },
	},
	{
		slug: 'exploring/preparing-for-the-sacraments',
		audience: 'exploring',
		en: {
			title: 'Preparing for the sacraments',
			description: 'Coming soon: preparing for the sacraments.',
		},
		zh: { title: '准备领受圣事', description: '即将推出：准备领受圣事。' },
	},
	{
		slug: 'exploring/next-step-in-singapore',
		audience: 'exploring',
		en: {
			title: 'Take a next step in Singapore',
			description: 'Coming soon: next steps with a parish in Singapore.',
		},
		zh: { title: '在新加坡踏出下一步', description: '即将推出：在新加坡堂区踏出下一步。' },
	},
	{
		slug: 'parents/first-teachers',
		audience: 'parents',
		ageRange: '0-10',
		en: {
			title: 'Parents as first teachers',
			description: 'Coming soon: parents as the first teachers of the faith.',
		},
		zh: { title: '父母是第一位老师', description: '即将推出：父母是信仰的第一位老师。' },
	},
	{
		slug: 'parents/liturgical-year-at-home',
		audience: 'parents',
		ageRange: '0-10',
		en: { title: 'Liturgical year at home', description: 'Coming soon: the liturgical year at home.' },
		zh: { title: '家中的礼仪年', description: '即将推出：家中的礼仪年。' },
	},
	{
		slug: 'parents/saints-for-kids',
		audience: 'parents',
		ageRange: '0-10',
		en: { title: 'Saints for kids', description: 'Coming soon: saints for children.' },
		zh: { title: '给孩子的圣人故事', description: '即将推出：给孩子的圣人故事。' },
	},
	{
		slug: 'parents/baptism',
		audience: 'parents',
		ageRange: '0-10',
		en: { title: 'Baptism', description: 'Coming soon: baptism for families.' },
		zh: { title: '洗礼', description: '即将推出：家庭与洗礼。' },
	},
	{
		slug: 'parents/first-reconciliation',
		audience: 'parents',
		ageRange: '7-10',
		en: { title: 'First Reconciliation', description: 'Coming soon: first reconciliation.' },
		zh: { title: '首次修和', description: '即将推出：首次修和圣事。' },
	},
	{
		slug: 'parents/first-communion',
		audience: 'parents',
		ageRange: '7-10',
		en: { title: 'First Communion', description: 'Coming soon: first holy Communion.' },
		zh: { title: '初领圣体', description: '即将推出：初领圣体。' },
	},
	{
		slug: 'parents/activities-by-age',
		audience: 'parents',
		ageRange: '0-10',
		en: { title: 'Activities by age', description: 'Coming soon: faith activities by age.' },
		zh: { title: '按年龄的活动', description: '即将推出：按年龄安排的信仰活动。' },
	},
];

function page({ title, description, audience, ageRange, comingSoonNote, parishNote }) {
	const age = ageRange ? `ageRange: "${ageRange}"\n` : '';
	return `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
audience: ${audience}
${age}reviewStatus: draft
comingSoon: true
references:
  - Catechism of the Catholic Church, vatican.va
  - Archdiocese of Singapore, catholic.sg
---

**Coming soon.** ${comingSoonNote}

${parishNote}
`;
}

for (const stub of stubs) {
	const enPath = path.join('src/content/docs', `${stub.slug}.md`);
	const zhPath = path.join('src/content/docs/zh-cn', `${stub.slug}.md`);
	await mkdir(path.dirname(enPath), { recursive: true });
	await mkdir(path.dirname(zhPath), { recursive: true });
	await writeFile(
		enPath,
		page({
			...stub.en,
			audience: stub.audience,
			ageRange: stub.ageRange,
			comingSoonNote:
				'This lesson is planned for a later milestone. You can still use the prayer library and the pages that are already written.',
			parishNote:
				'This is an independent learning resource. Please consult your parish for local practice.',
		}),
	);
	await writeFile(
		zhPath,
		page({
			...stub.zh,
			audience: stub.audience,
			ageRange: stub.ageRange,
			comingSoonNote: '这一课会在后续阶段补上。你仍可先使用祷文库和已经写好的页面。',
			parishNote: '本站是独立学习资源。本地习惯请向你的堂区查询。',
		}),
	);
}

console.log(`Wrote ${stubs.length} stub pairs.`);
