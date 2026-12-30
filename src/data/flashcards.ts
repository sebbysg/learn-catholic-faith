export interface Flashcard {
	id: string;
	deck: 'prayers' | 'mass';
	front: { en: string; zh: string };
	back: { en: string; zh: string };
}

export const flashcards: Flashcard[] = [
	{
		id: 'prayer-sign',
		deck: 'prayers',
		front: { en: 'Sign of the Cross', zh: '圣号经' },
		back: {
			en: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.',
			zh: '因父、及子、及圣神之名。阿们。',
		},
	},
	{
		id: 'prayer-our-father',
		deck: 'prayers',
		front: { en: 'What is the Our Father also called?', zh: '天主经又称为什么？' },
		back: { en: "The Lord's Prayer, taught by Jesus.", zh: '主祷文，是耶稣亲自教导的祈祷。' },
	},
	{
		id: 'prayer-hail-mary',
		deck: 'prayers',
		front: { en: 'Hail Mary, full of grace…', zh: '万福玛利亚，你充满圣宠……' },
		back: {
			en: 'The Hail Mary joins the angel’s greeting with the Church’s request that Mary pray for us.',
			zh: '圣母经把天使的请安，与教会求圣母为我们转祷连在一起。',
		},
	},
	{
		id: 'prayer-glory-be',
		deck: 'prayers',
		front: { en: 'Glory Be', zh: '圣三光荣颂' },
		back: {
			en: 'Glory be to the Father, and to the Son, and to the Holy Spirit…',
			zh: '愿光荣归于父、及子、及圣神……',
		},
	},
	{
		id: 'prayer-apostles',
		deck: 'prayers',
		front: { en: "Apostles' Creed", zh: '宗徒信经' },
		back: {
			en: 'A short summary of the faith, often prayed at the start of the Rosary.',
			zh: '信仰的简要纲要，常在玫瑰经开始时诵念。',
		},
	},
	{
		id: 'prayer-nicene',
		deck: 'prayers',
		front: { en: 'Which Creed is usually prayed at Sunday Mass?', zh: '主日弥撒通常诵念哪一篇信经？' },
		back: { en: 'The Nicene Creed.', zh: '尼西亚信经。' },
	},
	{
		id: 'mass-intro',
		deck: 'mass',
		front: { en: 'Introductory Rites', zh: '进堂式' },
		back: {
			en: 'The opening of the Mass: gathering, greeting, asking for mercy, and the opening prayer.',
			zh: '弥撒的开始：聚集、致候、忏悔，以及集祷经。',
		},
	},
	{
		id: 'mass-word',
		deck: 'mass',
		front: { en: 'Liturgy of the Word', zh: '圣道礼仪' },
		back: {
			en: 'Scripture is read, a psalm is sung, the Gospel is proclaimed, and the homily helps us listen.',
			zh: '宣读圣经、咏唱答唱咏、恭读福音，并借讲道帮助我们聆听。',
		},
	},
	{
		id: 'mass-eucharist',
		deck: 'mass',
		front: { en: 'Liturgy of the Eucharist', zh: '圣祭礼仪' },
		back: {
			en: 'Gifts of bread and wine are prepared, the Eucharistic Prayer is prayed, and Holy Communion is given.',
			zh: '准备饼酒，诵念感恩经，并领受圣体。',
		},
	},
	{
		id: 'mass-concluding',
		deck: 'mass',
		front: { en: 'Concluding Rites', zh: '礼成式' },
		back: {
			en: 'The blessing and dismissal send us out to live what we have celebrated.',
			zh: '祝福与派遣，使我们把所庆祝的奥迹活出来。',
		},
	},
	{
		id: 'mass-stand',
		deck: 'mass',
		front: { en: 'When do people usually stand at Mass?', zh: '弥撒中人们通常何时站立？' },
		back: {
			en: 'Often at the Gospel, the Creed, the Our Father, and other moments of greeting or sending.',
			zh: '常在福音、信经、天主经，以及其他致候或派遣的时刻。',
		},
	},
	{
		id: 'mass-visitor',
		deck: 'mass',
		front: { en: 'What can a visitor do at Communion?', zh: '访客在领圣体时可以怎么做？' },
		back: {
			en: 'Stay in the pew and pray, or come forward with arms crossed for a blessing. Both are welcome.',
			zh: '可以留在座位上祈祷，或双手交叉上前接受祝福。两种方式都受到欢迎。',
		},
	},
];

export function cardsForDeck(deck: Flashcard['deck']): Flashcard[] {
	return flashcards.filter((card) => card.deck === deck);
}
