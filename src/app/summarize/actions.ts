"use server";

import { summarizeArticle, SummarizeArticleOutput } from "@/ai/flows/summarize-external-article";

interface FormState extends Partial<SummarizeArticleOutput> {
  error: string | null;
}

export async function handleSummarize(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const url = formData.get("url") as string;
  if (!url) {
    return { error: "URL is required." };
  }

  try {
    const result = await summarizeArticle({ url });
    return { summary: result.summary, topic: result.topic, error: null };
  } catch (e: any) {
    console.error(e);
    // Provide a user-friendly error message.
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `সারাংশ তৈরি করা যায়নি: ${errorMessage}` };
  }
}
