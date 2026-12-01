import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { PackageOpen, Search, SlidersHorizontal } from 'lucide-react';
import { produtoService } from '../services/produtoService';
import { ProductCard } from '../components/ProductCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useCarrinho } from '../hooks/useCarrinho';

export function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');
  const [ordenacao, setOrdenacao] = useState('padrao');

  const { removerProdutoExcluido } = useCarrinho();

  const carregarProdutos = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const dados = await produtoService.getProdutos();
      setProdutos(Array.isArray(dados) ? dados : []);
    } catch (err) {
      setErro(err.message || 'Erro ao comunicar com o servidor');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarProdutos();
  }, [carregarProdutos]);

  const handleExcluir = async (id) => {
    await produtoService.excluirProduto(id);
    // Atualiza estado local de produtos
    setProdutos(prev => prev.filter(p => String(p.id) !== String(id)));
    // Remove do carrinho se estava lá (regra de negócio 4.2 e 5)
    removerProdutoExcluido(id);
  };

  // Extrai categorias únicas dinamicamente
  const categorias = ['Todas', ...new Set(produtos.map(p => p.categoria).filter(Boolean))];

  // Filtros de busca, categoria e ordenação (funcionalidade opcional bônus)
  const produtosFiltrados = produtos
    .filter(p => {
      const matchBusca = p.nome.toLowerCase().includes(busca.toLowerCase()) ||
                         p.descricao.toLowerCase().includes(busca.toLowerCase());
      const matchCat = categoriaAtiva === 'Todas' || p.categoria === categoriaAtiva;
      return matchBusca && matchCat;
    })
    .sort((a, b) => {
      if (ordenacao === 'menor-preco') return Number(a.preco) - Number(b.preco);
      if (ordenacao === 'maior-preco') return Number(b.preco) - Number(a.preco);
      if (ordenacao === 'nome') return a.nome.localeCompare(b.nome);
      return 0;
    });

  if (carregando) {
    return <LoadingSpinner mensagem="Carregando catálogo gamer Pichau..." />;
  }

  if (erro) {
    return (
      <ErrorMessage
        titulo="Falha ao carregar catálogo"
        mensagem={erro}
        onTentarNovamente={carregarProdutos}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Banner Principal Gamer */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-950 via-pichau-card to-pichau-dark border border-pichau-border p-8 sm:p-12 shadow-2xl">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-pichau-red text-white uppercase tracking-widest shadow-md">
            🔥 LANÇAMENTOS E OFERTAS
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            EQUIPAMENTOS DE <span className="text-pichau-red">ALTA PERFORMANCE</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Monte seu setup dos sonhos com os melhores processadores, placas de vídeo e periféricos com até 15% de desconto no PIX.
          </p>
        </div>
      </section>

      {/* Barra de Busca e Filtros */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-pichau-card border border-pichau-border p-4 rounded-2xl">
        {/* Campo de Busca */}
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por placa de vídeo, monitor, processador..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-pichau-dark border border-pichau-border text-white placeholder-gray-500 focus:outline-none focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20 text-sm"
          />
        </div>

        {/* Filtros: Categoria e Ordenação */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gray-400" />
            <select
              value={categoriaAtiva}
              onChange={(e) => setCategoriaAtiva(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-pichau-dark border border-pichau-border text-white text-sm focus:outline-none focus:border-pichau-red"
              aria-label="Filtrar por categoria"
            >
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <select
            value={ordenacao}
            onChange={(e) => setOrdenacao(e.target.value)}
            className="px-3 py-2.5 rounded-xl bg-pichau-dark border border-pichau-border text-white text-sm focus:outline-none focus:border-pichau-red"
            aria-label="Ordenar produtos"
          >
            <option value="padrao">Ordenar: Destaques</option>
            <option value="menor-preco">Menor Preço</option>
            <option value="maior-preco">Maior Preço</option>
            <option value="nome">Nome (A - Z)</option>
          </select>
        </div>
      </div>

      {/* Estado Vazio */}
      {produtosFiltrados.length === 0 ? (
        <div
          role="status"
          className="text-center py-20 px-4 bg-pichau-card border border-pichau-border rounded-2xl max-w-xl mx-auto space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-pichau-dark border border-pichau-border flex items-center justify-center mx-auto text-gray-400">
            <PackageOpen className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Nenhum produto encontrado</h2>
          <p className="text-sm text-gray-400">
            {busca || categoriaAtiva !== 'Todas'
              ? 'Nenhum resultado corresponde aos filtros selecionados. Tente ajustar sua busca.'
              : 'Nenhum produto está cadastrado no sistema no momento.'}
          </p>
          <div className="pt-2">
            {busca || categoriaAtiva !== 'Todas' ? (
              <button
                type="button"
                onClick={() => { setBusca(''); setCategoriaAtiva('Todas'); }}
                className="px-6 py-2.5 rounded-xl bg-pichau-dark border border-pichau-border hover:border-pichau-red text-white text-sm font-semibold transition-colors"
              >
                Limpar filtros
              </button>
            ) : (
              <Link
                to="/cadastro"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-lg shadow-pichau-red/30 transition-all hover:scale-105"
              >
                Cadastrar primeiro produto
              </Link>
            )}
          </div>
        </div>
      ) : (
        /* Grid Responsivo de Produtos */
        <section aria-label="Lista de produtos gamer">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {produtosFiltrados.map(produto => (
              <ProductCard
                key={produto.id}
                produto={produto}
                onExcluir={handleExcluir}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
