import React from 'react';
import { Newspaper, Github, Twitter, Instagram, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-accent p-1.5 rounded-sm">
                <Newspaper className="w-6 h-6 text-white" />
              </div>
              <h1 className="font-serif text-2xl font-black tracking-tighter italic">
                NOTÍCIA<span className="text-white opacity-80">REAL</span>
              </h1>
            </div>
            <p className="text-zinc-400 max-w-sm mb-6 leading-relaxed">
              O Notícia Real é o seu portal definitivo para notícias de última hora, análises profundas e reportagens imparciais do Brasil e do mundo.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-zinc-800 hover:bg-brand-accent rounded-full transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-zinc-800 hover:bg-brand-accent rounded-full transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-zinc-800 hover:bg-brand-accent rounded-full transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-accent">Categorias</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Brasil</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mundo</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tecnologia</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Esportes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-accent">Institucional</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Expediente</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ética e Compliance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-zinc-500 uppercase tracking-widest text-center">
          <p>© 2026 Notícia Real — Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Termos de Uso</a>
            <a href="#" className="hover:text-white">Fale Conosco</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
