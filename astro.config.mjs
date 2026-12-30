// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const exploring = [
	{ slug: 'exploring/start-here', en: 'Start here', zh: '从这里开始' },
	{ slug: 'exploring/scripture-basics', en: 'Scripture basics', zh: '圣经入门' },
	{ slug: 'exploring/the-creed', en: 'The Creed', zh: '信经' },
	{ slug: 'exploring/prayer-and-the-rosary', en: 'Prayer and the Rosary', zh: '祈祷与玫瑰经' },
	{ slug: 'exploring/the-mass', en: 'The Mass explained', zh: '弥撒解说' },
	{ slug: 'exploring/the-seven-sacraments', en: 'The seven sacraments', zh: '七件圣事' },
	{ slug: 'exploring/moral-life', en: 'Moral life', zh: '伦理生活' },
	{ slug: 'exploring/common-questions', en: 'Common questions', zh: '常见问题' },
	{ slug: 'exploring/saints-and-mary', en: 'Saints and Mary', zh: '圣人与圣母' },
	{ slug: 'exploring/the-liturgical-year', en: 'The liturgical year', zh: '礼仪年' },
	{ slug: 'exploring/preparing-for-the-sacraments', en: 'Preparing for the sacraments', zh: '准备领受圣事' },
	{ slug: 'exploring/next-step-in-singapore', en: 'Take a next step in Singapore', zh: '在新加坡踏出下一步' },
];

const parents = [
	{ slug: 'parents/first-teachers', en: 'Parents as first teachers', zh: '父母是第一位老师' },
	{ slug: 'parents/prayer-routines', en: 'Prayer routines at home', zh: '家中的祈祷习惯' },
	{ slug: 'parents/explaining-mass-to-kids', en: 'Explaining Mass to kids', zh: '向孩子解说弥撒' },
	{ slug: 'parents/liturgical-year-at-home', en: 'Liturgical year at home', zh: '家中的礼仪年' },
	{ slug: 'parents/saints-for-kids', en: 'Saints for kids', zh: '给孩子的圣人故事' },
	{ slug: 'parents/baptism', en: 'Baptism', zh: '洗礼' },
	{ slug: 'parents/first-reconciliation', en: 'First Reconciliation', zh: '首次修和' },
	{ slug: 'parents/first-communion', en: 'First Communion', zh: '初领圣体' },
	{ slug: 'parents/activities-by-age', en: 'Activities by age', zh: '按年龄的活动' },
];

const prayers = [
	{ slug: 'prayers', en: 'Prayer library', zh: '祷文库' },
	{ slug: 'prayers/sign-of-the-cross', en: 'Sign of the Cross', zh: '圣号经' },
	{ slug: 'prayers/our-father', en: 'Our Father', zh: '天主经' },
	{ slug: 'prayers/hail-mary', en: 'Hail Mary', zh: '圣母经' },
	{ slug: 'prayers/glory-be', en: 'Glory Be', zh: '圣三光荣颂' },
	{ slug: 'prayers/apostles-creed', en: "Apostles' Creed", zh: '宗徒信经' },
	{ slug: 'prayers/nicene-creed', en: 'Nicene Creed', zh: '尼西亚信经' },
	{ slug: 'prayers/guardian-angel', en: 'Guardian Angel', zh: '护守天神经' },
	{ slug: 'prayers/flashcards', en: 'Prayer flashcards', zh: '祷文闪卡' },
];

function sidebarItems(entries) {
	return entries.map((entry) => ({
		label: entry.en,
		slug: entry.slug,
		translations: { 'zh-CN': entry.zh },
	}));
}

export default defineConfig({
	integrations: [
		starlight({
			title: {
				en: 'Learn the Catholic Faith',
				'zh-CN': '认识天主教信仰',
			},
			description:
				'A private learning site with two tracks: exploring the faith, and parents passing the faith on to young children. Includes a bilingual prayer library.',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'English',
					lang: 'en',
				},
				'zh-cn': {
					label: '简体中文',
					lang: 'zh-CN',
				},
			},
			customCss: ['./src/styles/custom.css'],
			components: {
				Footer: './src/components/Footer.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
			},
			sidebar: [
				{
					label: 'Start',
					translations: { 'zh-CN': '开始' },
					items: [
						{ label: 'Home', slug: 'index', translations: { 'zh-CN': '首页' } },
						{ label: 'About this site', slug: 'about', translations: { 'zh-CN': '关于本站' } },
					],
				},
				{
					label: 'Exploring the faith',
					translations: { 'zh-CN': '探索信仰' },
					items: sidebarItems(exploring),
				},
				{
					label: 'Parents and families',
					translations: { 'zh-CN': '父母与家庭' },
					items: sidebarItems(parents),
				},
				{
					label: 'Prayers',
					translations: { 'zh-CN': '祷文' },
					items: sidebarItems(prayers),
				},
			],
		}),
	],
});
