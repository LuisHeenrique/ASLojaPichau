import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, PlusCircle, Home, Cpu, Menu, X } from 'lucide-react';
import { useCarrinho } from '../hooks/useCarrinho';

export function Header() {
  const { totalItens } = useCarrinho();
  const [menuAberto, setMenuAberto] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-pichau-red text-white shadow-lg shadow-pichau-red/20'
        : 'text-gray-300 hover:text-white hover:bg-pichau-border/60'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-pichau-card/95 backdrop-blur-md border-b border-pichau-border shadow-xl">
      {/* Top Banner de Promoção Gamer */}
      <div className="bg-gradient-to-r from-red-950 via-pichau-red to-red-950 text-white text-xs py-1 px-4 text-center font-bold tracking-wider uppercase flex items-center justify-center gap-2">
        <span>⚡ SEMANA GAMER PICHAU</span>
        <span className="hidden sm:inline">|</span>
        <span className="hidden sm:inline">15% DE DESCONTO NO PIX EM TODO O SITE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Estilo Pichau */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-pichau-red rounded-lg p-1"
            aria-label="Pichau Gamer - Ir para Home"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pichau-red to-red-800 flex items-center justify-center text-white shadow-lg shadow-pichau-red/30 group-hover:scale-105 transition-transform">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-2xl font-black italic tracking-tighter text-white">
                  PICHAU
                </span>
                <span className="text-xs font-extrabold uppercase px-1.5 py-0.5 rounded bg-pichau-red text-white tracking-widest">
                  GAMER
                </span>
              </div>
              <span className="text-[10px] font-semibold text-gray-400 tracking-wider uppercase -mt-1">
                Hardware & Alta Performance
              </span>
            </div>
          </Link>

          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-3" aria-label="Navegação principal">
            <NavLink to="/" className={linkClass} end>
              <Home className="w-4 h-4" />
              <span>Produtos</span>
            </NavLink>

            <NavLink to="/cadastro" className={linkClass}>
              <PlusCircle className="w-4 h-4" />
              <span>Novo Produto</span>
            </NavLink>

            <NavLink
              to="/carrinho"
              className={({ isActive }) =>
                `relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border transition-all ${
                  isActive
                    ? 'bg-pichau-red text-white border-pichau-red shadow-lg shadow-pichau-red/30'
                    : 'bg-pichau-dark/80 text-white border-pichau-border hover:border-pichau-red hover:bg-pichau-dark'
                }`
              }
              aria-label={`Carrinho com ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`}
            >
              <ShoppingCart className="w-5 h-5 text-pichau-red" />
              <span>Carrinho</span>
              {totalItens > 0 && (
                <span
                  className="ml-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-black rounded-full bg-pichau-red text-white shadow-sm"
                  data-testid="badge-total-itens"
                >
                  {totalItens}
                </span>
              )}
            </NavLink>
          </nav>

          {/* Botão Hambúrguer Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              to="/carrinho"
              className="relative p-2 rounded-lg bg-pichau-card border border-pichau-border text-white hover:border-pichau-red"
              aria-label={`Carrinho com ${totalItens} itens`}
            >
              <ShoppingCart className="w-6 h-6 text-pichau-red" />
              {totalItens > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-[10px] font-black rounded-full bg-pichau-red text-white">
                  {totalItens}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMenuAberto(!menuAberto)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-pichau-border/60 focus:outline-none focus:ring-2 focus:ring-pichau-red"
              aria-expanded={menuAberto}
              aria-label="Abrir menu de navegação"
            >
              {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Menu Aberto Mobile */}
      {menuAberto && (
        <div className="md:hidden bg-pichau-card border-b border-pichau-border px-4 pt-2 pb-4 space-y-2">
          <NavLink
            to="/"
            end
            onClick={() => setMenuAberto(false)}
            className={linkClass}
          >
            <Home className="w-4 h-4" />
            <span>Produtos</span>
          </NavLink>

          <NavLink
            to="/cadastro"
            onClick={() => setMenuAberto(false)}
            className={linkClass}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Novo Produto</span>
          </NavLink>

          <NavLink
            to="/carrinho"
            onClick={() => setMenuAberto(false)}
            className={linkClass}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Carrinho ({totalItens} {totalItens === 1 ? 'item' : 'itens'})</span>
          </NavLink>
        </div>
      )}
    </header>
  );
}
