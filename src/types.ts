export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  category: string;
}

export type Category = 'Geral' | 'Brasil' | 'Mundo' | 'Tecnologia' | 'Negócios' | 'Esportes' | 'Entretenimento';
