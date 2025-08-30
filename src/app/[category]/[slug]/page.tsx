import { articles, categories } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  return articles.map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: { params: { category: string; slug: string } }) {
  const article = articles.find((a) => a.category === params.category && a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const category = categories.find((c) => c.id === article.category);
  const relatedArticles = articles.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 3);

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href={`/${article.category}`} className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {category?.name} বিষয়ে ফিরে যান
        </Link>
      </div>

      <article>
        <header className="mb-8">
          <Badge variant="default" className="mb-4">{category?.name}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight mb-4">{article.title}</h1>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{article.author}</span>
            <Separator orientation="vertical" className="h-4" />
            <span>{article.date}</span>
          </div>
        </header>

        <Image
          src={article.image}
          data-ai-hint={article.dataAiHint}
          alt={article.title}
          width={1200}
          height={675}
          className="w-full rounded-lg object-cover aspect-video mb-8 shadow-lg"
        />

        <div className="prose max-w-none text-lg" dangerouslySetInnerHTML={{ __html: article.content }}></div>
      </article>

      <Separator className="my-12" />

      <section>
        <h2 className="text-3xl font-bold font-headline mb-8">সম্পর্কিত বিষয়</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedArticles.map((related) => (
            <Link key={related.slug} href={`/${related.category}/${related.slug}`}>
              <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
                <CardHeader className="p-0">
                  <Image
                    src={related.image}
                    data-ai-hint={related.dataAiHint}
                    alt={related.title}
                    width={400}
                    height={225}
                    className="w-full object-cover aspect-video"
                  />
                </CardHeader>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold line-clamp-2">{related.title}</h3>
                  <p className="text-xs text-muted-foreground mt-2">{related.date}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
