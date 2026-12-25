import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    role: z.string(),
    company: z.string(),
    timeline: z.string(),
    stack: z.array(z.string()),
    summary: z.string(),
    impact: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    relatedPost: z.string().optional(),
    glance: z.object({
      problem: z.string(),
      constraints: z.string(),
      decision: z.string(),
      result: z.string(),
    }).optional(),
    differently: z.array(z.object({ title: z.string(), body: z.string() })).optional(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
