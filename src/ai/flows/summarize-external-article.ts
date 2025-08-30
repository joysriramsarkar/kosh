'use server';

/**
 * @fileOverview Summarizes an external article given a URL.
 *
 * - summarizeArticle - A function that takes an article URL and returns a summary.
 * - SummarizeArticleInput - The input type for the summarizeArticle function.
 * - SummarizeArticleOutput - The return type for the summarizeArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {extractArticle} from '@/src/services/article-extractor';

const SummarizeArticleInputSchema = z.object({
  url: z.string().url().describe('The URL of the article to summarize.'),
});
export type SummarizeArticleInput = z.infer<typeof SummarizeArticleInputSchema>;

const SummarizeArticleOutputSchema = z.object({
  summary: z.string().describe('The summary of the article.'),
  topic: z.string().describe('The topic of the article.'),
});
export type SummarizeArticleOutput = z.infer<typeof SummarizeArticleOutputSchema>;

export async function summarizeArticle(input: SummarizeArticleInput): Promise<SummarizeArticleOutput> {
  return summarizeArticleFlow(input);
}

const identifyTopic = ai.defineTool({
  name: 'identifyTopic',
  description: 'Identifies the topic of an article.',
  inputSchema: z.object({
    articleContent: z.string().describe('The content of the article.'),
  }),
  outputSchema: z.string(),
},
async (input) => {
  // Basic implementation for topic identification.
  // In a real application, this could use an LLM or a more sophisticated algorithm.
  if (input.articleContent.includes('science')) {
    return 'Science';
  } else if (input.articleContent.includes('history')) {
    return 'History';
  } else if (input.articleContent.includes('arts')) {
    return 'Arts';
  } else {
    return 'General News';
  }
});

const summarizeArticlePrompt = ai.definePrompt({
  name: 'summarizeArticlePrompt',
  input: {schema: SummarizeArticleInputSchema},
  output: {schema: SummarizeArticleOutputSchema},
  tools: [identifyTopic],
  prompt: `You are an expert summarizer. Summarize the article content provided.

  Article Content: {{{articleContent}}}

  First, use the identifyTopic tool to identify the topic of the article. Then, provide a concise summary of the article and the identified topic.

  Summary:
  Topic: `,
});

const summarizeArticleFlow = ai.defineFlow(
  {
    name: 'summarizeArticleFlow',
    inputSchema: SummarizeArticleInputSchema,
    outputSchema: SummarizeArticleOutputSchema,
  },
  async input => {
    const articleContent = await extractArticle(input.url);
    if (!articleContent) {
      throw new Error('Could not extract article content from URL.');
    }

    const {output} = await summarizeArticlePrompt({ ...input, articleContent });
    return output!;
  }
);
