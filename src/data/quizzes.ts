export interface SelfCheckQuestion {
	id: string;
	prompt: { en: string; zh: string };
	choices: { id: string; text: { en: string; zh: string }; note: { en: string; zh: string } }[];
	answer: string;
}

export interface SelfCheck {
	id: string;
	title: { en: string; zh: string };
	questions: SelfCheckQuestion[];
}

export const massSelfCheck: SelfCheck = {
	id: 'mass-self-check',
	title: { en: 'A gentle self-check', zh: '轻松的自我核对' },
	questions: [
		{
			id: 'mass-parts',
			prompt: {
				en: 'Which pair names the two main parts of the Mass?',
				zh: '哪一组是弥撒的两个主要部分？',
			},
			answer: 'word-eucharist',
			choices: [
				{
					id: 'word-eucharist',
					text: { en: 'Liturgy of the Word and Liturgy of the Eucharist', zh: '圣道礼仪与圣祭礼仪' },
					note: {
						en: 'Yes. The Mass opens with Introductory Rites and closes with Concluding Rites around those two tables.',
						zh: '对。弥撒以进堂式开始、以礼成式结束，中间是圣道礼仪和圣祭礼仪。',
					},
				},
				{
					id: 'songs-notices',
					text: { en: 'Hymns and parish notices', zh: '圣歌与堂区报告' },
					note: {
						en: 'Those can be part of parish life, but they are not the two main parts of the Mass.',
						zh: '这些可以是堂区生活的一部分，但不是弥撒的两个主要部分。',
					},
				},
				{
					id: 'only-communion',
					text: { en: 'Only Holy Communion', zh: '只有领圣体' },
					note: {
						en: 'Communion is the summit of the Liturgy of the Eucharist, and the Mass is larger than that one moment.',
						zh: '领圣体是圣祭礼仪的高峰，但整台弥撒比这一刻更宽广。',
					},
				},
			],
		},
		{
			id: 'mass-gospel',
			prompt: {
				en: 'Why do people usually stand for the Gospel?',
				zh: '为什么恭读福音时人们通常站立？',
			},
			answer: 'honour',
			choices: [
				{
					id: 'honour',
					text: { en: 'To honour Christ speaking in the Gospel', zh: '为了尊敬在福音中说话的基督' },
					note: {
						en: 'Standing is a simple way of showing reverence for the Gospel.',
						zh: '站立是向福音表达敬意的简单方式。',
					},
				},
				{
					id: 'stretch',
					text: { en: 'Only because sitting is not allowed', zh: '只因为不可以坐下' },
					note: {
						en: 'The posture is about reverence, and anyone who cannot stand may remain seated.',
						zh: '这个姿势关乎敬意；不能站立的人可以坐着。',
					},
				},
			],
		},
		{
			id: 'mass-visitor',
			prompt: {
				en: 'If you are visiting and not receiving Holy Communion, what is a welcome option?',
				zh: '如果你是访客、暂不领圣体，哪一种做法是受欢迎的？',
			},
			answer: 'blessing-or-pew',
			choices: [
				{
					id: 'blessing-or-pew',
					text: {
						en: 'Come forward with arms crossed for a blessing, or stay in the pew and pray',
						zh: '双手交叉上前接受祝福，或留在座位上祈祷',
					},
					note: {
						en: 'Both are common and respectful. Follow the parish custom if an usher or neighbour quietly shows the way.',
						zh: '两种都很常见，也表达尊重。若接待员或旁人轻声提示，可按该堂区习惯。',
					},
				},
				{
					id: 'must-leave',
					text: { en: 'You must leave the church', zh: '必须离开教堂' },
					note: {
						en: 'Visitors are welcome to stay and pray with the community.',
						zh: '访客可以留下，与团体一起祈祷。',
					},
				},
			],
		},
		{
			id: 'mass-kids',
			prompt: {
				en: 'If a young child becomes restless, what is a kind response?',
				zh: '如果小孩开始坐不住，哪一种回应比较温和？',
			},
			answer: 'gentle',
			choices: [
				{
					id: 'gentle',
					text: {
						en: 'Step out briefly if needed, then return without shame',
						zh: '需要时短暂出去，再坦然回来',
					},
					note: {
						en: 'Children learn by being welcomed. A short pause is ordinary parish life.',
						zh: '孩子在被欢迎中学习。短暂离开是堂区生活里平常的事。',
					},
				},
				{
					id: 'perfect',
					text: { en: 'The visit only counts if the child stays silent', zh: '孩子必须全程安静才算数' },
					note: {
						en: 'Quiet helps, and so does patience. God is not waiting to grade the visit.',
						zh: '安静有帮助，耐心也同样重要。天主并不在给这次参与打分。',
					},
				},
			],
		},
	],
};

export function selfCheckById(id: string): SelfCheck | undefined {
	if (id === massSelfCheck.id) return massSelfCheck;
	return undefined;
}
