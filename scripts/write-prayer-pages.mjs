import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const prayers = [
	{
		id: 'sign-of-the-cross',
		enTitle: 'Sign of the Cross',
		zhTitle: '圣号经',
		enDesc: 'The Sign of the Cross in English, Chinese, and pinyin.',
		zhDesc: '圣号经的英文、中文和拼音。',
		enBody:
			'Catholics often begin and end prayer by tracing the cross and naming the Holy Trinity. It is a short way of saying that we belong to God.',
		zhBody: '天主教徒常在祈祷开始和结束时划十字圣号，呼求天主圣三。这是一句简短的话，表明我们属于天主。',
	},
	{
		id: 'our-father',
		enTitle: 'Our Father',
		zhTitle: '天主经',
		enDesc: "The Lord's Prayer in English, Chinese, and pinyin.",
		zhDesc: '天主经的英文、中文和拼音。',
		enBody:
			'Jesus taught this prayer to his disciples. It is prayed at Mass and in daily prayer. See Matthew 6:9-13 and Luke 11:2-4, and CCC 2759-2865.',
		zhBody: '耶稣把这篇祈祷教给门徒。弥撒和日常祈祷中都会诵念。参见玛窦福音 6:9-13、路加福音 11:2-4，以及《天主教教理》2759-2865。',
	},
	{
		id: 'hail-mary',
		enTitle: 'Hail Mary',
		zhTitle: '圣母经',
		enDesc: 'The Hail Mary in English, Chinese, and pinyin.',
		zhDesc: '圣母经的英文、中文和拼音。',
		enBody:
			'The first part echoes the greetings in Luke 1:28 and Luke 1:42. The second part asks Mary to pray for us. See CCC 2676-2677.',
		zhBody: '前半呼应路加福音 1:28 和 1:42 的请安；后半求圣母为我们祈祷。参见《天主教教理》2676-2677。',
	},
	{
		id: 'glory-be',
		enTitle: 'Glory Be',
		zhTitle: '圣三光荣颂',
		enDesc: 'The Glory Be in English, Chinese, and pinyin.',
		zhDesc: '圣三光荣颂的英文、中文和拼音。',
		enBody: 'This short doxology praises the Father, the Son, and the Holy Spirit.',
		zhBody: '这篇短颂赞美圣父、圣子和圣神。',
	},
	{
		id: 'apostles-creed',
		enTitle: "Apostles' Creed",
		zhTitle: '宗徒信经',
		enDesc: "The Apostles' Creed in English, Chinese, and pinyin.",
		zhDesc: '宗徒信经的英文、中文和拼音。',
		enBody:
			'This Creed is a compact summary of the faith. The English text on this page follows the Compendium of the Catechism published by the Holy See. The current Roman Missal (ICEL) translation used at Mass is copyrighted; for the wording prayed in many English-speaking parishes, see an official liturgical source such as the USCCB Order of Mass.',
		zhBody:
			'宗徒信经是信仰的简要纲要。本页英文采用圣座出版的《天主教教理纲要》。现行罗马弥撒经书的英文译文受版权保护；若要对照许多英语堂区弥撒中的文字，请查阅官方礼仪来源。',
	},
	{
		id: 'nicene-creed',
		enTitle: 'Nicene Creed',
		zhTitle: '尼西亚信经',
		enDesc: 'The Nicene Creed, with a note on the copyrighted Roman Missal translation.',
		zhDesc: '尼西亚信经，并注明现行罗马弥撒经书译文的版权。',
		enBody:
			'The Nicene Creed is usually prayed at Sunday Mass. The current Roman Missal (ICEL) English translation is copyrighted, so this page does not reproduce that text. The English here is a traditional public-domain form. For the wording used in the present Roman Missal, see the [USCCB Order of Mass](https://www.usccb.org/prayer-and-worship/the-mass/order-of-mass) or your parish missalette.',
		zhBody:
			'主日弥撒通常诵念尼西亚信经。现行罗马弥撒经书的英文译文受版权保护，本页不转载该译文。这里的英文采用传统、可公开使用的形式。若要对照现行弥撒经书，请查阅堂区或官方礼仪来源。',
	},
	{
		id: 'guardian-angel',
		enTitle: 'Guardian Angel',
		zhTitle: '护守天神经',
		enDesc: 'The Guardian Angel prayer in English, Chinese, and pinyin.',
		zhDesc: '护守天神经的英文、中文和拼音。',
		enBody:
			'Many families teach this short prayer to young children. It asks the guardian angel to stay near, protect, and guide.',
		zhBody: '许多家庭会教小孩子念这篇短祷，求护守天使常在身边，保护并引导。',
	},
];

function mdx({ title, description, body, id, prayerImport }) {
	return `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
audience: shared
reviewStatus: draft
references:
  - Compendium of the Catechism of the Catholic Church, Appendix A, vatican.va
  - Vatican News Chinese prayers, vaticannews.va/zh/prayers
  - Catechism of the Catholic Church, vatican.va
---

import PrayerDisplay from '${prayerImport}';

${body}

<PrayerDisplay id="${id}" />
`;
}

for (const prayer of prayers) {
	const enDir = path.join('src/content/docs/prayers');
	const zhDir = path.join('src/content/docs/zh-cn/prayers');
	await mkdir(enDir, { recursive: true });
	await mkdir(zhDir, { recursive: true });
	await writeFile(
		path.join(enDir, `${prayer.id}.mdx`),
		mdx({
			title: prayer.enTitle,
			description: prayer.enDesc,
			body: prayer.enBody,
			id: prayer.id,
			prayerImport: '../../../components/PrayerDisplay.astro',
		}),
	);
	await writeFile(
		path.join(zhDir, `${prayer.id}.mdx`),
		mdx({
			title: prayer.zhTitle,
			description: prayer.zhDesc,
			body: prayer.zhBody,
			id: prayer.id,
			prayerImport: '../../../../components/PrayerDisplay.astro',
		}),
	);
}

console.log(`Wrote ${prayers.length} prayer page pairs.`);
