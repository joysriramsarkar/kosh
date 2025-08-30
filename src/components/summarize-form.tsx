"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect } from "react";
import { handleSummarize } from "@/app/summarize/actions";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

const initialState = {
  summary: null,
  topic: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          সারাংশ করা হচ্ছে...
        </>
      ) : (
        "সারাংশ করুন"
      )}
    </Button>
  );
}

export function SummarizeForm() {
  const [state, formAction] = useFormState(handleSummarize, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "একটি ত্রুটি ঘটেছে",
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>প্রবন্ধের সারাংশ</CardTitle>
          <CardDescription>
            যেকোনো প্রবন্ধের URL এখানে পেস্ট করুন এবং আমাদের AI চালিত টুল দিয়ে একটি সংক্ষিপ্ত সারাংশ পান।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-2">
              <Input
                name="url"
                type="url"
                placeholder="https://example.com/article"
                required
                className="flex-grow"
              />
              <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      {state.summary && state.topic && (
        <div className="mt-8 space-y-6">
          <Card className="bg-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                শনাক্ত করা বিষয়
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{state.topic}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                AI-জেনারেটেড সারাংশ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <p>{state.summary}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
