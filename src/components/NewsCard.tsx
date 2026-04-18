import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Clock } from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
  featured?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, featured }) => {
  const date = new Date(article.publishedAt).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long'
  });

  if (featured) {
    return (
      <motion.a 
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="group relative grid md:grid-cols-2 gap-0 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm hover:shadow-md transition-all h-full cursor-pointer decoration-transparent"
      >
        <div className="relative aspect-[16/9] md:aspect-auto overflow-hidden">
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-brand-accent text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Destaque
            </span>
          </div>
        </div>
        <div className="p-6 md:p-8 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-zinc-500 mb-4 text-xs font-semibold uppercase tracking-widest">
            <span>{article.source}</span>
            <span className="w-1 h-1 rounded-full bg-zinc-300" />
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{date}</span>
            </div>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-4 group-hover:text-brand-accent transition-colors">
            {article.title}
          </h2>
          <p className="text-zinc-600 line-clamp-3 mb-6 leading-relaxed">
            {article.description}
          </p>
          <div className="inline-flex items-center gap-2 text-brand-accent font-bold hover:gap-3 transition-all underline underline-offset-4">
            Ler notícia completa <ExternalLink className="w-4 h-4" />
          </div>
        </div>
      </motion.a>
    );
  }

  return (
    <motion.a 
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative flex flex-col h-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm hover:shadow-md transition-all cursor-pointer decoration-transparent"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm text-brand-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border border-zinc-200">
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-zinc-400 mb-3 text-[10px] font-bold uppercase tracking-widest">
          <span className="text-zinc-600">{article.source}</span>
          <span className="w-1 h-1 rounded-full bg-zinc-200" />
          <span>{date}</span>
        </div>
        <h3 className="font-serif text-xl font-bold leading-snug mb-3 group-hover:text-brand-accent transition-colors line-clamp-3">
          {article.title}
        </h3>
        <p className="text-zinc-500 text-sm line-clamp-2 mb-4 leading-relaxed">
          {article.description}
        </p>
        <div className="mt-auto pt-4 border-t border-zinc-50 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center gap-1.5 text-brand-accent font-bold text-xs uppercase">
            Continuar lendo <ExternalLink className="w-3 h-3" />
          </div>
        </div>
      </div>
    </motion.a>
  );
};
