import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Work experience collection
const work = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    current: z.boolean().optional(),
    logo: z.string().optional(),
    link: z.string().url().optional(),
    skills: z.array(z.string()).optional(),
  }),
});

// Education collection
const education = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/education" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    current: z.boolean().optional(),
    logo: z.string().optional(),
    link: z.string().url().optional(),
    skills: z.array(z.string()).optional(),
  }),
});

// Projects collection
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string(),
    startDate: z.coerce.date(),
    order: z.coerce.number().int().positive().optional(),
    endDate: z.coerce.date().optional(),
    skills: z.array(z.string()),
    demoLink: z.string().url().optional(),
    sourceLink: z.string().url().optional(),
    sponsor: z
      .object({
        name: z.string(),
        url: z.string().url(),
        logo: z.string(),
        logoDark: z.string().optional(),
        review: z.string().optional(),
      })
      .optional(),
  }),
});

// Hackathons collection
const hackathons = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/hackathons" }),
  schema: z.object({
    title: z.string(),
    location: z.string(),
    description: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    logo: z.string().optional(),
    sourceLink: z.string().url().optional(),
  }),
});

// Blog collection
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).optional(),
    }),
});

// About collection
const about = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/about" }),
  schema: z.object({
    title: z.string(),
    photo: z.string().optional(),
  }),
});

export const collections = {
  work,
  education,
  projects,
  hackathons,
  blog,
  about,
};
