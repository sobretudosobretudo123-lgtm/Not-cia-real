/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, TrendingUp, ChevronRight, Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { NewsCard } from './components/NewsCard';
import { Footer } from './components/Footer';
import { fetchNews } from './services/newsService';
import { NewsArticle, Category } from './types';

export default function App() {
  const [category, setCategory] = useState<Category>('Geral');
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function loadNews(cat: Category, isRefresh = false) {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    
    try {
      const data = await fetchNews(cat);
      setNews(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadNews(category);
  }, [category]);

  const featuredArticle = news[0];
  const otherArticles = news.slice(1);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-accent selection:text-white">
      <Header 
        activeCategory={category} 
        onCategoryChange={setCategory} 
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* News Feed Top */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-brand-accent" />
            <h2 className="text-xl font-black uppercase tracking-tighter text-brand-primary">
              Principais do Dia <span className="text-zinc-400 font-medium">/ {category}</span>
            </h2>
          </div>
          <button 
            disabled={loading || refreshing}
            onClick={() => loadNews(category, true)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-brand-accent transition-colors disabled:opacity-50"
          >
            {refreshing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            <span>Atualizar</span>
          </button>
        </div>

        {loading ? (
          <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-zinc-400">
            <Loader2 className="w-12 h-12 animate-spin text-brand-accent" />
            <p className="font-medium animate-pulse">Buscando notícias reais para você...</p>
          </div>
        ) : (
          <div className="space-y-12">
            {featuredArticle && (
              <section>
                <NewsCard article={featuredArticle} featured />
              </section>
            )}

            {otherArticles.length > 0 && (
              <section>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  <AnimatePresence mode="popLayout">
                    {otherArticles.map((article, index) => (
                      <motion.div
                        key={article.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <NewsCard article={article} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            )}
            
            {news.length === 0 && !loading && (
              <div className="h-[40vh] flex flex-col items-center justify-center text-zinc-500 border-2 border-dashed border-zinc-200 rounded-3xl">
                <p className="text-lg font-serif italic mb-4">Nenhuma notícia encontrada nesta categoria.</p>
                <button 
                  onClick={() => loadNews(category)}
                  className="bg-brand-primary text-white px-6 py-2 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-brand-accent transition-all"
                >
                  Tentar novamente
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

