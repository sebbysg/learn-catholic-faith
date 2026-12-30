import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				audience: z.enum(['exploring', 'parents', 'shared', 'all']).optional(),
				ageRange: z.string().optional(),
				references: z.array(z.string()).optional(),
				reviewStatus: z.enum(['draft', 'reviewed']).default('draft'),
				comingSoon: z.boolean().optional(),
			}),
		}),
	}),
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
