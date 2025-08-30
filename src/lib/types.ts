export interface Article {
  slug: string;
  title: string;
  category: 'science' | 'history' | 'arts';
  image: string;
  dataAiHint: string;
  summary: string;
  content: string;
  author: string;
  date: string;
}

export interface Category {
  id: 'science' | 'history' | 'arts';
  name: string;
  description: string;
  image: string;
  dataAiHint: string;
}
