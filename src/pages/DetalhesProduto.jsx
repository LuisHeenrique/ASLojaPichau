import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, CheckCircle2, AlertOctagon, AlertTriangle, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { produtoService } from '../services/produtoService';
import { useCarrinho } from '../hooks/useCarrinho';
import { LoadingSpinner } from '../components/LoadingSpinner';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80';

export function DetalhesProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const [erroImg, setErroImg] = useState(false);
  const [feedbackAdicionado, setFeedbackAdicionado] = useState(false);

  const { adicionarAoCarrinho, obterQuantidadeNoCarrinho } = useCarrinho();

  const carregarProduto = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      setNaoEncontrado(false);
      const dados = await produtoService.getProdutoPorId(id);
      
      // JSON Server pode retornar objeto vazio ou 404 dependendo da versão
      if (!dados || !dados.nome) {
        setNaoEncontrado(true);
      } else {
        setProduto(dados);
      }
    } catch (err) {
      if (err.message && err.message.includes('404')) {
        setNaoEncontrado(true);
      } else {
        setErro(err.message || 'Erro ao carregar detalhes do produto');
      }
    } finally {
      setCarregando(false);
    }
  }, [id]);

  useEffect(() => {
    carregarProduto();
  }, [carregarProduto]);

  if (carregando) {
    return <LoadingSpinner mensagem="Buscando especificações do produto..." />;
  }

  // Id Inexistente (4.3: Exibir mensagem de produto não encontrado com link para a Home, sem quebrar a página)
  if (naoEncontrado) {
    return (
      <div
        role="alert"
        className="max-w-xl mx-auto my-16 p-8 rounded-2xl bg-pichau-card border border-pichau-border text-center space-y-4 shadow-2xl"
      >
        <div className="w-16 h-16 rounded-full bg-red-950/60 border border-red-800 text-red-500 flex items-center justify-center mx-auto">
          <AlertOctagon className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white">Produto não encontrado</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          O produto com identificador <strong>#{id}</strong> não existe ou foi removido do catálogo.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-lg shadow-pichau-red/30 transition-all hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para a Loja</span>
          </Link>
        </div>
      </div>
    );
  }

  if (erro) {
    return (
      <div
        role="alert"
        className="max-w-xl mx-auto my-16 p-8 rounded-2xl bg-red-950/40 border border-red-800 text-center space-y-4 shadow-2xl"
      >
        <div className="w-16 h-16 rounded-full bg-red-900/60 border border-red-600 text-red-400 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white">Erro ao comunicar com a API</h2>
        <p className="text-sm text-red-200">{erro}</p>
        <div className="pt-4 flex justify-center gap-3">
          <button
            type="button"
            onClick={carregarProduto}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-lg shadow-pichau-red/30 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Tentar novamente</span>
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pichau-dark border border-pichau-border hover:border-pichau-red text-white font-semibold text-sm transition-colors"
          >
            Voltar
          </Link>
        </div>
      </div>
    );
  }

  const { nome, descricao, preco, imagem, estoque, categoria } = produto;
  const estoqueNum = Number(estoque);
  const qtdNoCarrinho = obterQuantidadeNoCarrinho(produto.id);
  const isEsgotado = estoqueNum <= 0;
  const estoqueMaximoAtingido = qtdNoCarrinho >= estoqueNum;
  const botaoDesativado = isEsgotado || estoqueMaximoAtingido;

  // Cálculos no estilo Pichau
  const precoPix = Number(preco);
  const precoParcelado = precoPix * 1.15;
  const valorParcela = precoParcelado / 12;

  const formatarMoeda = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleAdicionar = () => {
    const resultado = adicionarAoCarrinho(produto, 1);
    if (resultado.success) {
      setFeedbackAdicionado(true);
      setTimeout(() => setFeedbackAdicionado(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Navegação de Volta */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para o catálogo</span>
        </Link>
      </div>

      {/* Card Principal de Detalhes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-pichau-card border border-pichau-border rounded-3xl p-6 sm:p-10 shadow-2xl">
        
        {/* Lado Esquerdo: Imagem com Fallback onError */}
        <div className="flex flex-col items-center justify-center bg-pichau-dark border border-pichau-border/60 rounded-2xl p-8 relative min-h-[380px]">
          {isEsgotado && (
            <span
              role="alert"
              className="absolute top-4 left-4 px-3 py-1 text-xs font-black rounded-lg bg-red-600 text-white uppercase tracking-wider shadow-lg shadow-red-600/40 flex items-center gap-1.5"
            >
              <AlertOctagon className="w-4 h-4" />
              Produto Esgotado
            </span>
          )}

          <img
            src={erroImg ? FALLBACK_IMAGE : imagem}
            alt={`Imagem detalhada de ${nome}`}
            onError={() => setErroImg(true)}
            className={`max-h-[360px] w-auto object-contain transition-transform duration-300 hover:scale-105 ${
              isEsgotado ? 'grayscale opacity-60' : ''
            }`}
          />
        </div>

        {/* Lado Direito: Informações e Ação de Compra */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {categoria && (
              <span className="inline-block px-3 py-1 rounded-md bg-pichau-dark text-gray-300 text-xs font-bold uppercase tracking-wider border border-pichau-border">
                {categoria}
              </span>
            )}

            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              {nome}
            </h1>

            {/* Informações de Estoque */}
            <div className="flex items-center gap-3">
              {isEsgotado ? (
                <span role="alert" className="text-xs font-black text-red-500 uppercase tracking-wider flex items-center gap-1">
                  <AlertOctagon className="w-4 h-4" />
                  Sem estoque no momento
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Disponível em estoque: <strong className="text-white">{estoqueNum} unidades</strong>
                </span>
              )}

              {qtdNoCarrinho > 0 && (
                <span className="text-xs text-gray-400 border-l border-pichau-border pl-3">
                  (Você tem <strong className="text-pichau-red">{qtdNoCarrinho}</strong> no carrinho)
                </span>
              )}
            </div>

            {/* Preços Pichau */}
            <div className="bg-pichau-dark/80 border border-pichau-border/80 rounded-2xl p-5 space-y-2">
              <p className="text-xs text-gray-400">
                De <span className="line-through">{formatarMoeda(precoParcelado)}</span> por:
              </p>
              <div className="text-3xl sm:text-4xl font-black text-pichau-red tracking-tight">
                {formatarMoeda(precoPix)}
              </div>
              <p className="text-sm font-bold text-emerald-400">
                à vista com 15% de desconto no PIX
              </p>
              <p className="text-xs text-gray-400">
                ou até 12x de <strong className="text-gray-300">{formatarMoeda(valorParcela)}</strong> sem juros no cartão
              </p>
            </div>

            {/* Descrição */}
            <div>
              <h2 className="text-sm font-bold text-gray-200 uppercase tracking-wider mb-2">
                Especificações & Descrição
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {descricao}
              </p>
            </div>
          </div>

          {/* Botão de Compra e Alertas de Estoque */}
          <div className="space-y-3 pt-4 border-t border-pichau-border">
            {/* Mensagem de Estoque Máximo Atingido conforme 4.3 */}
            {estoqueMaximoAtingido && !isEsgotado && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-amber-950/60 border border-amber-600/80 text-amber-200 text-xs font-bold flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Estoque máximo atingido! Toda a quantidade disponível ({estoqueNum} un) já está no seu carrinho.</span>
              </div>
            )}

            {feedbackAdicionado && (
              <div
                role="status"
                className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-600/80 text-emerald-200 text-xs font-bold flex items-center gap-2 animate-bounce"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Produto adicionado com sucesso ao carrinho!</span>
              </div>
            )}

            <button
              type="button"
              disabled={botaoDesativado}
              onClick={handleAdicionar}
              className={`w-full py-4 px-6 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all ${
                botaoDesativado
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                  : 'bg-pichau-red hover:bg-pichau-redHover text-white shadow-xl shadow-pichau-red/30 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>
                {isEsgotado
                  ? 'PRODUTO ESGOTADO'
                  : estoqueMaximoAtingido
                  ? 'LIMITE DE ESTOQUE NO CARRINHO'
                  : 'ADICIONAR AO CARRINHO'}
              </span>
            </button>

            {/* Garantias rápidas */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pichau-red" />
                <span>Garantia de 12 meses</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-pichau-red" />
                <span>Envio rápido e seguro</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
