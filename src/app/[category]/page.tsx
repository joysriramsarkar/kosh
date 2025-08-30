import { articles, categories } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.id,
  }));
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = categories.find((c) => c.id === params.category);
  if (!category) {
    notFound();
  }

  const categoryArticles = articles.filter((article) => article.category === params.category);

  return (
    <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          সব বিষয়ে ফিরে যান
        </Link>
      </div>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">{category.name}</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">{category.description}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {categoryArticles.map((article) => (
          <Link key={article.slug} href={`/${article.category}/${article.slug}`}>
            <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
              <CardHeader className="p-0">
                <Image
                  src={article.image}
                  data-ai-hint={article.dataAiHint}
                  alt={article.title}
                  width={600}
                  height={340}
                  className="w-full object-cover aspect-video"
                />
              </CardHeader>
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-2">{category.name}</Badge>
                <h2 className="text-xl font-semibold mb-2 line-clamp-2">{article.title}</h2>
                <p className="text-muted-foreground text-sm line-clamp-3">{article.summary}</p>
                <p className="text-xs text-muted-foreground mt-4">{article.date}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
