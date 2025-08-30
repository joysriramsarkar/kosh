'use server';
/**
 * @fileOverview Generates articles for the website.
 *
 * - generateArticles - A function that generates a specified number of articles on given topics.
 * - GenerateArticlesInput - The input type for the generateArticles function.
 * - GenerateArticlesOutput - The return type for the generateArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArticleSchema = z.object({
  slug: z.string().describe('A URL-friendly slug for the article.'),
  title: z.string().describe('The title of the article.'),
  category: z.enum(['science', 'history', 'arts']).describe('The category of the article.'),
  image: z.string().url().describe('A placeholder image URL from picsum.photos.'),
  dataAiHint: z.string().describe('Two keywords for the image.'),
  summary: z.string().describe('A short summary of the article.'),
  content: z.string().describe('The full content of the article in HTML format.'),
  author: z.string().describe('The author of the article.'),
  date: z.string().describe('The publication date of the article.'),
});

const GenerateArticlesInputSchema = z.object({
  count: z.number().describe('The number of articles to generate.'),
  topics: z.array(z.string()).describe('The topics for the articles.'),
});
export type GenerateArticlesInput = z.infer<typeof GenerateArticlesInputSchema>;

const GenerateArticlesOutputSchema = z.object({
  articles: z.array(ArticleSchema),
});
export type GenerateArticlesOutput = z.infer<typeof GenerateArticlesOutputSchema>;

const generateArticlesPrompt = ai.definePrompt({
  name: 'generateArticlesPrompt',
  input: {schema: GenerateArticlesInputSchema},
  output: {schema: GenerateArticlesOutputSchema},
  prompt: `You are a content creator for a Bengali blog. Generate a list of articles based on the provided topics.

Generate {{count}} articles on the following topics: {{#each topics}}{{{this}}}{{/each}}.

For each article, provide all the fields in the output schema. The content should be in Bengali and formatted as HTML paragraphs. Make sure the image URL is from picsum.photos with random dimensions.`,
});

export async function generateArticles(
  input: GenerateArticlesInput
): Promise<GenerateArticlesOutput> {
  const {output} = await generateArticlesPrompt(input);
  return output!;
}
