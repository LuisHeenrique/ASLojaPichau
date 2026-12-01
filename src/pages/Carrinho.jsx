import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft, AlertCircle, CheckCircle, PackageOpen } from 'lucide-react';
import { useCarrinho } from '../hooks/useCarrinho';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=400&q=80';

export function Carrinho() {
  const {
    itens,
    alterarQuantidade,
    removerDoCarrinho,
    limparCarrinho,
    totalItens,
    valorTotal,
  } = useCarrinho();

  const [avisoEstoque, setAvisoEstoque] = useState({});
  const [compraFinalizada, setCompraFinalizada] = useState(false);

  const formatarMoeda = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleAumentar = (item) => {
    if (item.quantidade >= item.estoque) {
      setAvisoEstoque(prev => ({
        ...prev,
        [item.id]: `Estoque máximo atingido (${item.estoque} unidades disponíveis).`,
      }));
      setTimeout(() => {
        setAvisoEstoque(prev => {
          const novos = { ...prev };
          delete novos[item.id];
          return novos;
        });
      }, 3000);
      return;
    }

    alterarQuantidade(item.id, item.quantidade + 1);
  };

  const handleDiminuir = (item) => {
    if (item.quantidade > 1) {
      alterarQuantidade(item.id, item.quantidade - 1);
      // Limpa aviso se houver
      if (avisoEstoque[item.id]) {
        setAvisoEstoque(prev => {
          const novos = { ...prev };
          delete novos[item.id];
          return novos;
        });
      }
    }
  };

  const handleFinalizarCompra = () => {
    setCompraFinalizada(true);
    limparCarrinho();
  };

  // Estado de Compra Finalizada com Sucesso (Bônus show de bola)
  if (compraFinalizada) {
    return (
      <div className="max-w-xl mx-auto my-16 p-8 rounded-3xl bg-pichau-card border border-pichau-border text-center space-y-5 shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-emerald-950/80 border border-emerald-600 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-white">Pedido Realizado com Sucesso!</h2>
        <p className="text-sm text-gray-300 leading-relaxed">
          Obrigado pela sua compra simulada na <strong>PICHAU GAMER</strong>! Seu pedido de hardware de alta performance foi processado.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            onClick={() => setCompraFinalizada(false)}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-xl shadow-pichau-red/30 transition-all hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Início e Comprar Mais</span>
          </Link>
        </div>
      </div>
    );
  }

  // Carrinho Vazio (requisito 4.4: mensagem com link para a Home)
  if (itens.length === 0) {
    return (
      <div
        role="status"
        className="max-w-xl mx-auto my-16 p-8 rounded-3xl bg-pichau-card border border-pichau-border text-center space-y-5 shadow-2xl"
      >
        <div className="w-20 h-20 rounded-full bg-pichau-dark border border-pichau-border text-gray-400 flex items-center justify-center mx-auto">
          <PackageOpen className="w-10 h-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">Seu carrinho está vazio</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Você ainda não adicionou nenhum item gamer ao carrinho. Explore nosso catálogo e turbine seu setup agora mesmo!
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-xl shadow-pichau-red/30 transition-all hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Explorar Produtos</span>
          </Link>
        </div>
      </div>
    );
  }

  const valorPix = valorTotal;
  const valorParcelado = valorPix * 1.15;
  const valorParcela = valorParcelado / 12;

  return (
    <div className="space-y-8">
      {/* Cabeçalho do Carrinho */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-pichau-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
            <ShoppingCart className="w-8 h-8 text-pichau-red" />
            <span>Carrinho de Compras</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Você tem <strong>{totalItens}</strong> {totalItens === 1 ? 'item' : 'itens'} no carrinho
          </p>
        </div>

        <button
          type="button"
          onClick={limparCarrinho}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pichau-dark hover:bg-red-950/60 border border-pichau-border hover:border-red-800 text-gray-300 hover:text-red-400 text-xs font-bold transition-colors"
          aria-label="Limpar todos os itens do carrinho"
        >
          <Trash2 className="w-4 h-4 text-red-500" />
          <span>Limpar Carrinho</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de Itens do Carrinho */}
        <div className="lg:col-span-2 space-y-4">
          {itens.map((item) => {
            const subtotal = item.quantidade * item.preco;
            const estoqueAtingido = item.quantidade >= item.estoque;

            return (
              <div
                key={item.id}
                className="bg-pichau-card border border-pichau-border rounded-2xl p-4 sm:p-6 transition-all hover:border-pichau-border/80 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 relative"
              >
                {/* Imagem do Produto */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-pichau-dark border border-pichau-border rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                  <img
                    src={item.imagem || FALLBACK_IMAGE}
                    alt={item.nome}
                    onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Detalhes do Produto */}
                <div className="flex-1 space-y-1.5 w-full">
                  <Link
                    to={`/produto/${item.id}`}
                    className="text-sm sm:text-base font-bold text-white hover:text-pichau-red transition-colors line-clamp-1"
                  >
                    {item.nome}
                  </Link>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                    <span>
                      Unitário: <strong className="text-gray-200">{formatarMoeda(item.preco)}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Estoque Máximo: <strong className="text-gray-200">{item.estoque} un</strong>
                    </span>
                  </div>

                  {/* Mensagem de Estoque Atingido */}
                  {(estoqueAtingido || avisoEstoque[item.id]) && (
                    <div
                      role="alert"
                      className="text-xs text-amber-400 font-bold flex items-center gap-1.5 pt-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{avisoEstoque[item.id] || 'Limite do estoque atingido para este produto.'}</span>
                    </div>
                  )}

                  {/* Controles de Quantidade e Subtotal */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 bg-pichau-dark border border-pichau-border rounded-xl p-1">
                      <button
                        type="button"
                        onClick={() => handleDiminuir(item)}
                        disabled={item.quantidade <= 1}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-white hover:bg-pichau-border disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        aria-label={`Diminuir quantidade de ${item.nome}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>

                      <span className="w-8 text-center text-sm font-black text-white" aria-label={`Quantidade atual: ${item.quantidade}`}>
                        {item.quantidade}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAumentar(item)}
                        disabled={estoqueAtingido}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:text-white hover:bg-pichau-border disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        aria-label={`Aumentar quantidade de ${item.nome}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block uppercase font-bold">Subtotal</span>
                      <span className="text-base sm:text-lg font-black text-pichau-red">
                        {formatarMoeda(subtotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Botão Remover Item */}
                <button
                  type="button"
                  onClick={() => removerDoCarrinho(item.id)}
                  className="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-900/50 transition-colors self-end sm:self-center"
                  aria-label={`Remover ${item.nome} do carrinho`}
                  title="Remover produto"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            );
          })}

          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continuar comprando</span>
            </Link>
          </div>
        </div>

        {/* Resumo do Pedido Estilo Pichau */}
        <div className="bg-pichau-card border border-pichau-border rounded-3xl p-6 sm:p-8 space-y-6 h-fit sticky top-28 shadow-2xl">
          <h2 className="text-xl font-black text-white border-b border-pichau-border pb-4">
            Resumo do Pedido
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Quantidade de Itens</span>
              <strong className="text-white">{totalItens}</strong>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <strong className="text-white">{formatarMoeda(valorTotal)}</strong>
            </div>

            <div className="flex justify-between text-gray-400">
              <span>Frete</span>
              <strong className="text-emerald-400 font-bold uppercase text-xs">Grátis</strong>
            </div>

            <div className="pt-3 border-t border-pichau-border/60">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-300">Total à vista no PIX</span>
                <span className="text-2xl font-black text-pichau-red">
                  {formatarMoeda(valorPix)}
                </span>
              </div>
              <p className="text-xs text-emerald-400 font-bold text-right mt-1">
                (Economia de 15% aplicada)
              </p>
              <p className="text-xs text-gray-400 text-right mt-0.5">
                ou 12x de {formatarMoeda(valorParcela)} sem juros
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleFinalizarCompra}
            className="w-full py-4 px-6 rounded-2xl bg-pichau-red hover:bg-pichau-redHover text-white font-black text-base shadow-xl shadow-pichau-red/30 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <span>FINALIZAR PEDIDO</span>
          </button>
        </div>
      </div>
    </div>
  );
}
