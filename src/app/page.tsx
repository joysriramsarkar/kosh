import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { categories } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  তথ্য গোলক: জ্ঞানের জগতে স্বাগতম
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  বিজ্ঞান, ইতিহাস, এবং শিল্পকলার গভীর থেকে জ্ঞান অন্বেষণ করুন। আমাদের সংক্ষিপ্ত এবং তথ্যবহুল প্রবন্ধের মাধ্যমে আপনার জানার আগ্রহকে বাড়িয়ে তুলুন।
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="#categories">
                  <Button size="lg">
                    অন্বেষণ শুরু করুন
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/summarize">
                  <Button size="lg" variant="outline">
                    প্রবন্ধ সারাংশ করুন
                  </Button>
                </Link>
              </div>
            </div>
            <Image
              src="https://picsum.photos/600/400"
              data-ai-hint="library books"
              width={600}
              height={400}
              alt="Hero"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
            />
          </div>
        </div>
      </section>
      
      <section id="categories" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">আপনার আগ্রহের বিষয় বেছে নিন</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                আমরা বিভিন্ন বিষয়কে থিম অনুযায়ী সাজিয়েছি যাতে আপনি সহজেই আপনার পছন্দের ক্ষেত্রে জ্ঞান অর্জন করতে পারেন।
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {categories.map((category) => (
              <Link key={category.id} href={`/${category.id}`}>
                <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                  <CardHeader className="p-0">
                    <Image
                      src={category.image}
                      data-ai-hint={category.dataAiHint}
                      width={600}
                      height={400}
                      alt={category.name}
                      className="rounded-t-lg object-cover aspect-video"
                    />
                  </CardHeader>
                  <CardContent className="text-center p-6">
                    <CardTitle className="text-2xl font-bold font-headline mt-4">{category.name}</CardTitle>
                    <CardDescription className="mt-2 text-muted-foreground">{category.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
