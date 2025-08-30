import { SummarizeForm } from "@/components/summarize-form";

export default function SummarizePage() {
  return (
    <div className="container mx-auto max-w-3xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">AI প্রবন্ধ সারাংশকারী</h1>
        <p className="text-lg md:text-xl text-muted-foreground">
          আমাদের বুদ্ধিমান টুলের সাহায্যে দীর্ঘ প্রবন্ধকে সহজে হজমযোগ্য সারাংশে পরিণত করুন।
        </p>
      </div>
      <SummarizeForm />
    </div>
  );
}
