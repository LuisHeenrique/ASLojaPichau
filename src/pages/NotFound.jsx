import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="relative mb-6">
        <span className="text-8xl sm:text-9xl font-black text-pichau-border/60 tracking-widest select-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="p-4 rounded-2xl bg-pichau-card border border-pichau-border text-pichau-red shadow-2xl">
            <Compass className="w-12 h-12 animate-spin-slow" />
          </div>
        </div>
      </div>

      <h1 className="text-2xl sm:text-4xl font-black text-white mb-3">
        PÁGINA NÃO ENCONTRADA
      </h1>

      <p className="text-sm sm:text-base text-gray-400 max-w-md mb-8 leading-relaxed">
        Ops! O endereço que você tentou acessar não existe no mapa do nosso e-commerce ou foi movido para outro setor.
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-xl shadow-pichau-red/30 transition-all hover:scale-105 active:scale-95"
      >
        <Home className="w-4 h-4" />
        <span>Voltar para a Página Inicial</span>
      </Link>
    </div>
  );
}
