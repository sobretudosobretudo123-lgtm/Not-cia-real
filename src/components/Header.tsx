import React from 'react';
import { Newspaper, Search, Menu, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Category } from '../types';

interface HeaderProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const Logo = () => (
  <motion.div 
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex items-center gap-2"
  >
    <div className="bg-brand-accent p-1.5 rounded-sm">
      <Newspaper className="w-6 h-6 text-white" />
    </div>
    <div className="flex flex-col">
      <h1 className="font-serif text-2xl font-black tracking-tighter leading-none text-brand-primary">
        NOTÍCIA<span className="text-brand-accent">REAL</span>
      </h1>
      <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase leading-none">
        A Verdade dos Fatos
      </span>
    </div>
  </motion.div>
);

const categories: Category[] = ['Geral', 'Brasil', 'Mundo', 'Tecnologia', 'Negócios', 'Esportes', 'Entretenimento'];

export const Header: React.FC<HeaderProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-zinc-200">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-zinc-100 rounded-full transition-colors lg:hidden">
            <Menu className="w-5 h-5" />
          </button>
          <Logo />
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Buscar notícias..." 
              className="pl-10 pr-4 py-2 bg-zinc-100 rounded-full text-zinc-800 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-accent/20 w-64 transition-all"
            />
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
          </div>
          <button className="flex items-center gap-2 hover:text-brand-accent transition-colors">
            <User className="w-5 h-5" />
            <span>Minha Conta</span>
          </button>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="border-t border-zinc-100 overflow-x-auto no-scrollbar scroll-smooth">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`
                px-4 py-3 text-sm font-semibold whitespace-nowrap transition-all relative
                ${activeCategory === cat ? 'text-brand-accent' : 'text-zinc-500 hover:text-zinc-800'}
              `}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div 
                  layoutId="activeCategory"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent"
                />
              )}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};
