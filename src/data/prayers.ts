export type VerificationStatus = 'needs-verification';

export interface PrayerLine {
	en: string;
	zh: string;
	pinyin: string;
}

export interface Prayer {
	id: string;
	slug: string;
	title: { en: string; zh: string };
	aka?: { en?: string; zh?: string };
	summary: { en: string; zh: string };
	englishSource: string;
	chineseSource: string;
	verification: {
		zh: VerificationStatus;
		pinyin: VerificationStatus;
	};
	lines: PrayerLine[];
}

export const prayers: Prayer[] = [
	{
		id: 'sign-of-the-cross',
		slug: 'prayers/sign-of-the-cross',
		title: { en: 'Sign of the Cross', zh: '圣号经' },
		summary: {
			en: 'The short prayer that begins and ends so many Catholic prayers.',
			zh: '许多天主教祈祷开始和结束时所用的短祷。',
		},
		englishSource:
			'Traditional English wording, matching the Compendium of the Catechism of the Catholic Church, Appendix A.',
		chineseSource:
			'Standard Chinese Catholic wording: 因父、及子、及圣神之名。阿们。',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'In the name of the Father,',
				zh: '因父、',
				pinyin: 'Yīn fù,',
			},
			{
				en: 'and of the Son,',
				zh: '及子、',
				pinyin: 'jí zǐ,',
			},
			{
				en: 'and of the Holy Spirit.',
				zh: '及圣神之名。',
				pinyin: 'jí shèngshén zhī míng.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
	{
		id: 'our-father',
		slug: 'prayers/our-father',
		title: { en: 'Our Father', zh: '天主经' },
		aka: { en: "The Lord's Prayer", zh: '主祷文' },
		summary: {
			en: 'The prayer Jesus taught his disciples.',
			zh: '耶稣教导门徒的祈祷。',
		},
		englishSource:
			'Traditional English wording from the Compendium of the Catechism of the Catholic Church, Appendix A (Holy See).',
		chineseSource:
			'Standard Chinese Catholic 天主经, matching Vatican News Chinese and common parish use: 我们的天父…阿们。',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'Our Father who art in heaven,',
				zh: '我们的天父，',
				pinyin: 'Wǒmen de tiānfù,',
			},
			{
				en: 'hallowed be thy name.',
				zh: '愿你的名受显扬；',
				pinyin: 'yuàn nǐ de míng shòu xiǎnyáng;',
			},
			{
				en: 'Thy kingdom come.',
				zh: '愿你的国来临；',
				pinyin: 'yuàn nǐ de guó láilín;',
			},
			{
				en: 'Thy will be done on earth, as it is in heaven.',
				zh: '愿你的旨意奉行在人间，如同在天上。',
				pinyin: 'yuàn nǐ de zhǐyì fèngxíng zài rénjiān, rútóng zài tiānshàng.',
			},
			{
				en: 'Give us this day our daily bread,',
				zh: '求你今天赏给我们日用的食粮；',
				pinyin: 'qiú nǐ jīntiān shǎng gěi wǒmen rìyòng de shíliáng;',
			},
			{
				en: 'and forgive us our trespasses,',
				zh: '求你宽恕我们的罪过，',
				pinyin: 'qiú nǐ kuānshù wǒmen de zuìguò,',
			},
			{
				en: 'as we forgive those who trespass against us,',
				zh: '如同我们宽恕别人一样；',
				pinyin: 'rútóng wǒmen kuānshù biérén yīyàng;',
			},
			{
				en: 'and lead us not into temptation,',
				zh: '不要让我们陷于诱惑；',
				pinyin: 'bùyào ràng wǒmen xiànyú yòuhuò;',
			},
			{
				en: 'but deliver us from evil.',
				zh: '但救我们免于凶恶。',
				pinyin: 'dàn jiù wǒmen miǎn yú xiōng\'è.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
	{
		id: 'hail-mary',
		slug: 'prayers/hail-mary',
		title: { en: 'Hail Mary', zh: '圣母经' },
		summary: {
			en: 'The prayer that joins the angel’s greeting with the Church’s plea for Mary’s intercession.',
			zh: '把天使的请安与教会祈求圣母转祷结合在一起的祷文。',
		},
		englishSource:
			'Traditional English wording from the Compendium of the Catechism of the Catholic Church, Appendix A (Holy See).',
		chineseSource:
			'Standard Chinese Catholic 圣母经: 万福玛利亚…你的亲子耶稣同受赞颂…阿们。',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'Hail, Mary, full of grace,',
				zh: '万福玛利亚，你充满圣宠，',
				pinyin: 'Wànfú Mǎlìyà, nǐ chōngmǎn shèngchǒng,',
			},
			{
				en: 'the Lord is with thee.',
				zh: '主与你同在。',
				pinyin: 'zhǔ yǔ nǐ tóng zài.',
			},
			{
				en: 'Blessed art thou among women,',
				zh: '你在妇女中受赞颂，',
				pinyin: 'nǐ zài fùnǚ zhōng shòu zànsòng,',
			},
			{
				en: 'and blessed is the fruit of thy womb, Jesus.',
				zh: '你的亲子耶稣同受赞颂。',
				pinyin: 'nǐ de qīnzǐ Yēsū tóng shòu zànsòng.',
			},
			{
				en: 'Holy Mary, Mother of God,',
				zh: '天主圣母玛利亚，',
				pinyin: 'Tiānzhǔ shèngmǔ Mǎlìyà,',
			},
			{
				en: 'pray for us sinners,',
				zh: '求你现在和我们临终时，',
				pinyin: 'qiú nǐ xiànzài hé wǒmen línzhōng shí,',
			},
			{
				en: 'now and at the hour of our death.',
				zh: '为我们罪人祈求天主。',
				pinyin: 'wèi wǒmen zuìrén qíqiú Tiānzhǔ.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
	{
		id: 'glory-be',
		slug: 'prayers/glory-be',
		title: { en: 'Glory Be', zh: '圣三光荣颂' },
		aka: { en: 'Glory Be to the Father', zh: '圣三光荣经' },
		summary: {
			en: 'A short doxology of praise to the Holy Trinity.',
			zh: '赞美天主圣三的短颂。',
		},
		englishSource:
			'Traditional English wording from the Compendium of the Catechism of the Catholic Church, Appendix A (Holy See).',
		chineseSource:
			'Standard Chinese Catholic 圣三光荣颂, matching Vatican News Chinese: 愿光荣归于父、及子、及圣神…阿们。',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'Glory be to the Father,',
				zh: '愿光荣归于父、',
				pinyin: 'Yuàn guāngróng guīyú fù,',
			},
			{
				en: 'and to the Son,',
				zh: '及子、',
				pinyin: 'jí zǐ,',
			},
			{
				en: 'and to the Holy Spirit,',
				zh: '及圣神。',
				pinyin: 'jí shèngshén.',
			},
			{
				en: 'as it was in the beginning,',
				zh: '起初如何，',
				pinyin: 'qǐchū rúhé,',
			},
			{
				en: 'is now, and ever shall be,',
				zh: '今日亦然，',
				pinyin: 'jīnrì yìrán,',
			},
			{
				en: 'world without end.',
				zh: '直到永远。',
				pinyin: 'zhídào yǒngyuǎn.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
	{
		id: 'apostles-creed',
		slug: 'prayers/apostles-creed',
		title: { en: "Apostles' Creed", zh: '宗徒信经' },
		summary: {
			en: 'An ancient summary of the faith, often prayed with the Rosary.',
			zh: '古老的信仰纲要，常在玫瑰经中诵念。',
		},
		englishSource:
			'English text from the Compendium of the Catechism of the Catholic Church (Holy See). This is not the current Roman Missal (ICEL) translation used at Mass in many English-speaking countries.',
		chineseSource:
			'Standard Chinese Catholic 宗徒信经, aligned with Vatican News Chinese and common parish wording.',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'I believe in God, the Father almighty,',
				zh: '我信全能的天主父，',
				pinyin: 'Wǒ xìn quánnéng de Tiānzhǔ fù,',
			},
			{
				en: 'Creator of heaven and earth,',
				zh: '天地万物的创造者。',
				pinyin: 'tiāndì wànwù de chuàngzàozhě.',
			},
			{
				en: 'and in Jesus Christ, his only Son, our Lord,',
				zh: '我信父的唯一子，我们的主耶稣基督。',
				pinyin: 'Wǒ xìn fù de wéiyī zǐ, wǒmen de zhǔ Yēsū Jīdū.',
			},
			{
				en: 'who was conceived by the Holy Spirit,',
				zh: '他因圣神降孕，',
				pinyin: 'tā yīn shèngshén jiàngyùn,',
			},
			{
				en: 'born of the Virgin Mary,',
				zh: '由童贞玛利亚诞生。',
				pinyin: 'yóu tóngzhēn Mǎlìyà dànshēng.',
			},
			{
				en: 'suffered under Pontius Pilate,',
				zh: '他在比拉多执政时蒙难，',
				pinyin: 'tā zài Bǐlāduō zhízhèng shí méngnàn,',
			},
			{
				en: 'was crucified, died and was buried;',
				zh: '被钉在十字架上，死而安葬。',
				pinyin: 'bèi dīng zài shízìjià shàng, sǐ ér ānzàng.',
			},
			{
				en: 'he descended into hell;',
				zh: '他下降阴府，',
				pinyin: 'tā xiàjiàng yīnfǔ,',
			},
			{
				en: 'on the third day he rose again from the dead;',
				zh: '第三日从死者中复活。',
				pinyin: 'dì sān rì cóng sǐzhě zhōng fùhuó.',
			},
			{
				en: 'he ascended into heaven,',
				zh: '他升了天，',
				pinyin: 'tā shēng le tiān,',
			},
			{
				en: 'and is seated at the right hand of God the Father almighty;',
				zh: '坐在全能天主父的右边。',
				pinyin: 'zuò zài quánnéng Tiānzhǔ fù de yòubiān.',
			},
			{
				en: 'from there he will come to judge the living and the dead.',
				zh: '他要从天降来，审判生者死者。',
				pinyin: 'tā yào cóng tiān jiàng lái, shěnpàn shēngzhě sǐzhě.',
			},
			{
				en: 'I believe in the Holy Spirit,',
				zh: '我信圣神，',
				pinyin: 'Wǒ xìn shèngshén,',
			},
			{
				en: 'the holy catholic Church,',
				zh: '我信圣而公教会，',
				pinyin: 'wǒ xìn shèng ér gōng jiàohuì,',
			},
			{
				en: 'the communion of saints,',
				zh: '诸圣的相通，',
				pinyin: 'zhū shèng de xiāngtōng,',
			},
			{
				en: 'the forgiveness of sins,',
				zh: '罪过的赦免，',
				pinyin: 'zuìguò de shèmiǎn,',
			},
			{
				en: 'the resurrection of the body,',
				zh: '肉身的复活，',
				pinyin: 'ròushēn de fùhuó,',
			},
			{
				en: 'and life everlasting.',
				zh: '永恒的生命。',
				pinyin: 'yǒnghéng de shēngmìng.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
	{
		id: 'nicene-creed',
		slug: 'prayers/nicene-creed',
		title: { en: 'Nicene Creed', zh: '尼西亚信经' },
		aka: { en: 'Niceno-Constantinopolitan Creed', zh: '尼西亚－君士坦丁堡信经' },
		summary: {
			en: 'The Creed prayed at Sunday Mass. The current Roman Missal English translation is copyrighted, so this page uses a traditional public-domain English form and links to official sources.',
			zh: '主日弥撒中诵念的信经。现行英文罗马弥撒经书译文受版权保护，本页中文采用通用天主教礼仪用语。',
		},
		englishSource:
			'Traditional English wording of the Nicene Creed, widely printed before the current ICEL Roman Missal translation. The current Roman Missal (ICEL) English text is copyrighted; see the USCCB Order of Mass rather than treating this page as a substitute for the missal.',
		chineseSource:
			'Standard Chinese Catholic 尼西亚信经 used in Chinese-speaking Catholic communities.',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'I believe in one God, the Father Almighty,',
				zh: '我信唯一的天主，全能的圣父，',
				pinyin: 'Wǒ xìn wéiyī de Tiānzhǔ, quánnéng de shèngfù,',
			},
			{
				en: 'Maker of heaven and earth, and of all things visible and invisible.',
				zh: '天地万物，无论有形无形，都是他所创造的。',
				pinyin: 'tiāndì wànwù, wúlùn yǒuxíng wúxíng, dōu shì tā suǒ chuàngzào de.',
			},
			{
				en: 'And in one Lord Jesus Christ, the only-begotten Son of God,',
				zh: '我信唯一的主、耶稣基督、天主的独生子。',
				pinyin: 'Wǒ xìn wéiyī de zhǔ, Yēsū Jīdū, Tiānzhǔ de dúshēngzǐ.',
			},
			{
				en: 'born of the Father before all ages;',
				zh: '他在万世之前，由圣父所生。',
				pinyin: 'tā zài wànshì zhīqián, yóu shèngfù suǒ shēng.',
			},
			{
				en: 'God from God, Light from Light, true God from true God;',
				zh: '他是出自天主的天主，出自光明的光明，出自真天主的真天主。',
				pinyin:
					'tā shì chūzì Tiānzhǔ de Tiānzhǔ, chūzì guāngmíng de guāngmíng, chūzì zhēn Tiānzhǔ de zhēn Tiānzhǔ.',
			},
			{
				en: 'begotten, not made, consubstantial with the Father;',
				zh: '他是圣父所生，而非圣父所造，与圣父同性同体，',
				pinyin: 'tā shì shèngfù suǒ shēng, ér fēi shèngfù suǒ zào, yǔ shèngfù tóngxìng tóngtǐ,',
			},
			{
				en: 'by whom all things were made.',
				zh: '万物是借着他而造成的。',
				pinyin: 'wànwù shì jièzhe tā ér zàochéng de.',
			},
			{
				en: 'Who for us men, and for our salvation, came down from heaven,',
				zh: '他为了我们人类，并为了我们的得救，从天降下。',
				pinyin: 'tā wèile wǒmen rénlèi, bìng wèile wǒmen de déjiù, cóng tiān jiàngxià.',
			},
			{
				en: 'and was incarnate by the Holy Spirit of the Virgin Mary, and was made man.',
				zh: '他因圣神，由童贞玛利亚取得肉躯，而成为人。',
				pinyin: 'tā yīn shèngshén, yóu tóngzhēn Mǎlìyà qǔdé ròuqū, ér chéngwéi rén.',
			},
			{
				en: 'He was crucified also for us under Pontius Pilate, suffered and was buried.',
				zh: '他在般雀比拉多执政时，为我们被钉在十字架上，受难而被埋葬。',
				pinyin:
					'tā zài Bānquè Bǐlāduō zhízhèng shí, wèi wǒmen bèi dīng zài shízìjià shàng, shòunàn ér bèi máizàng.',
			},
			{
				en: 'And the third day he rose again according to the Scriptures,',
				zh: '他正如圣经所载，第三日复活了。',
				pinyin: 'tā zhèngrú Shèngjīng suǒ zǎi, dì sān rì fùhuó le.',
			},
			{
				en: 'and ascended into heaven. He sitteth at the right hand of the Father;',
				zh: '他升了天，坐在圣父的右边。',
				pinyin: 'tā shēng le tiān, zuò zài shèngfù de yòubiān.',
			},
			{
				en: 'and he shall come again with glory to judge the living and the dead;',
				zh: '他还要光荣地降来，审判生者死者，',
				pinyin: 'tā hái yào guāngróng de jiànglái, shěnpàn shēngzhě sǐzhě,',
			},
			{
				en: 'and his kingdom shall have no end.',
				zh: '他的神国万世无疆。',
				pinyin: 'tā de shénguó wànshì wújiāng.',
			},
			{
				en: 'And in the Holy Spirit, the Lord and Giver of life,',
				zh: '我信圣神，他是主及赋予生命者，',
				pinyin: 'Wǒ xìn shèngshén, tā shì zhǔ jí fùyǔ shēngmìng zhě,',
			},
			{
				en: 'who proceedeth from the Father and the Son;',
				zh: '由圣父圣子所共发。',
				pinyin: 'yóu shèngfù shèngzǐ suǒ gòng fā.',
			},
			{
				en: 'who together with the Father and the Son is adored and glorified;',
				zh: '他和圣父圣子，同受钦崇，同享光荣，',
				pinyin: 'tā hé shèngfù shèngzǐ, tóng shòu qīnchóng, tóng xiǎng guāngróng,',
			},
			{
				en: 'who spoke by the prophets.',
				zh: '他曾借先知们发言。',
				pinyin: 'tā céng jiè xiānzhīmen fāyán.',
			},
			{
				en: 'And in one, holy, catholic and apostolic Church.',
				zh: '我信唯一、至圣、至公、从宗徒传下来的教会。',
				pinyin: 'Wǒ xìn wéiyī, zhìshèng, zhìgōng, cóng zōngtú chuán xiàlái de jiàohuì.',
			},
			{
				en: 'I confess one baptism for the remission of sins.',
				zh: '我承认赦罪的圣洗，只有一个。',
				pinyin: 'Wǒ chéngrèn shèzuì de shèngxǐ, zhǐyǒu yī gè.',
			},
			{
				en: 'And I look for the resurrection of the dead,',
				zh: '我期待死人的复活，',
				pinyin: 'Wǒ qīdài sǐrén de fùhuó,',
			},
			{
				en: 'and the life of the world to come.',
				zh: '及来世的生命。',
				pinyin: 'jí láishì de shēngmìng.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
	{
		id: 'guardian-angel',
		slug: 'prayers/guardian-angel',
		title: { en: 'Guardian Angel', zh: '护守天神经' },
		aka: { en: 'Angel of God', zh: '求护守天使颂' },
		summary: {
			en: 'A short prayer many families teach young children.',
			zh: '许多家庭会教小孩子念的短祷。',
		},
		englishSource:
			'Traditional English wording from the Compendium of the Catechism of the Catholic Church, Appendix A (Holy See).',
		chineseSource:
			'Vatican News Chinese: 我的护守天使，天主既使你照顾我，求你常保护我，指引我，管理我。阿们。',
		verification: { zh: 'needs-verification', pinyin: 'needs-verification' },
		lines: [
			{
				en: 'Angel of God, my guardian dear,',
				zh: '我的护守天使，',
				pinyin: 'Wǒ de hùshǒu tiānshǐ,',
			},
			{
				en: 'to whom God’s love commits me here,',
				zh: '天主既使你照顾我，',
				pinyin: 'Tiānzhǔ jì shǐ nǐ zhàogù wǒ,',
			},
			{
				en: 'ever this day be at my side,',
				zh: '求你常保护我，',
				pinyin: 'qiú nǐ cháng bǎohù wǒ,',
			},
			{
				en: 'to light and guard, to rule and guide.',
				zh: '指引我，管理我。',
				pinyin: 'zhǐyǐn wǒ, guǎnlǐ wǒ.',
			},
			{
				en: 'Amen.',
				zh: '阿们。',
				pinyin: 'Āmen.',
			},
		],
	},
];

export const libraryPrayerIds = [
	'sign-of-the-cross',
	'our-father',
	'hail-mary',
	'glory-be',
	'apostles-creed',
	'nicene-creed',
] as const;

export function prayerById(id: string): Prayer | undefined {
	return prayers.find((prayer) => prayer.id === id);
}

export function prayerBySlug(slug: string): Prayer | undefined {
	return prayers.find((prayer) => prayer.slug === slug);
}
