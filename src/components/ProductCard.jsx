import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Edit3, Trash2, AlertOctagon, CheckCircle2 } from 'lucide-react';

// Imagem substituta de alta confiabilidade via SVG inline data URL para hardware gamer
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80';

export function ProductCard({ produto, onExcluir }) {
  const [exibindoModal, setExibindoModal] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [erroImg, setErroImg] = useState(false);

  const { id, nome, preco, imagem, estoque, categoria } = produto;

  const isEsgotado = Number(estoque) <= 0;
  const isEstoqueBaixo = Number(estoque) > 0 && Number(estoque) <= 2;

  // Formatação de Preços no estilo Pichau
  const precoPix = Number(preco);
  const precoParcelado = precoPix * 1.15; // Preço sem o desconto do PIX
  const valorParcela = precoParcelado / 12;

  const formatarMoeda = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleConfirmarExclusao = async () => {
    try {
      setExcluindo(true);
      await onExcluir(id);
      setExibindoModal(false);
    } catch {
      setExcluindo(false);
    }
  };

  return (
    <>
      <article className="group relative flex flex-col bg-pichau-card border border-pichau-border rounded-2xl overflow-hidden hover:border-pichau-red/70 hover:shadow-2xl hover:shadow-pichau-red/10 transition-all duration-300">
        
        {/* Badges de Estoque e Categoria */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
          {categoria && (
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-pichau-dark/90 text-gray-300 border border-pichau-border/60 uppercase tracking-wider backdrop-blur-sm">
              {categoria}
            </span>
          )}

          {isEsgotado ? (
            <span
              role="alert"
              className="ml-auto px-2.5 py-1 text-xs font-black rounded-md bg-red-600 text-white shadow-lg shadow-red-600/40 uppercase tracking-wider flex items-center gap-1"
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              Esgotado
            </span>
          ) : isEstoqueBaixo ? (
            <span
              role="alert"
              className="ml-auto px-2.5 py-1 text-xs font-black rounded-md bg-amber-500 text-black shadow-lg shadow-amber-500/30 uppercase tracking-wider animate-pulse"
            >
              Restam {estoque} un
            </span>
          ) : (
            <span className="ml-auto px-2 py-0.5 text-[10px] font-bold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Em estoque ({estoque})
            </span>
          )}
        </div>

        {/* Imagem do Produto com Fallback onError */}
        <div className="relative w-full h-52 bg-pichau-dark flex items-center justify-center overflow-hidden p-4">
          <img
            src={erroImg ? FALLBACK_IMAGE : imagem}
            alt={`Foto de ${nome}`}
            onError={() => setErroImg(true)}
            className={`max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 ${
              isEsgotado ? 'grayscale opacity-60' : ''
            }`}
            loading="lazy"
          />
        </div>

        {/* Informações do Produto */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3
              className="text-sm font-semibold text-gray-200 group-hover:text-white line-clamp-2 min-h-[40px] mb-3 leading-snug"
              title={nome}
            >
              {nome}
            </h3>

            {/* Bloco de Preço Estilo Pichau */}
            <div className="space-y-1 mb-4">
              <p className="text-[11px] text-gray-400">
                De <span className="line-through">{formatarMoeda(precoParcelado)}</span> por:
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-pichau-red tracking-tight">
                  {formatarMoeda(precoPix)}
                </span>
              </div>
              <p className="text-xs font-bold text-emerald-400">
                à vista no PIX com 15% de desconto
              </p>
              <p className="text-[11px] text-gray-400">
                ou 12x de <strong className="text-gray-300">{formatarMoeda(valorParcela)}</strong> sem juros
              </p>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="pt-3 border-t border-pichau-border/60 space-y-2">
            <Link
              to={`/produto/${id}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-md shadow-pichau-red/20 transition-all hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-pichau-red"
              aria-label={`Ver detalhes de ${nome}`}
            >
              <Eye className="w-4 h-4" />
              <span>Ver detalhes</span>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                to={`/editar/${id}`}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-pichau-dark hover:bg-pichau-border text-gray-300 hover:text-white text-xs font-semibold border border-pichau-border transition-colors focus:outline-none focus:ring-2 focus:ring-pichau-border"
                aria-label={`Editar ${nome}`}
              >
                <Edit3 className="w-3.5 h-3.5 text-blue-400" />
                <span>Editar</span>
              </Link>

              <button
                type="button"
                onClick={() => setExibindoModal(true)}
                className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-pichau-dark hover:bg-red-950/60 text-gray-300 hover:text-red-400 text-xs font-semibold border border-pichau-border hover:border-red-800 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                aria-label={`Excluir ${nome}`}
              >
                <Trash2 className="w-3.5 h-3.5 text-red-500" />
                <span>Excluir</span>
              </button>
            </div>
          </div>

        </div>
      </article>

      {/* Modal de Confirmação de Exclusão */}
      {exibindoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
        >
          <div className="w-full max-w-md bg-pichau-card border border-pichau-border rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-500">
              <div className="p-3 rounded-xl bg-red-950/80 border border-red-800/80">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 id="modal-titulo" className="text-lg font-bold text-white">
                  Excluir Produto
                </h3>
                <p className="text-xs text-gray-400">Esta ação não poderá ser desfeita</p>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed">
              Tem certeza de que deseja excluir permanentemente o produto{' '}
              <strong className="text-white">"{nome}"</strong>? Se este item estiver no carrinho, ele também será removido.
            </p>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                disabled={excluindo}
                onClick={() => setExibindoModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-300 hover:text-white hover:bg-pichau-border/60 transition-colors disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={excluindo}
                onClick={handleConfirmarExclusao}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/30 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {excluindo ? 'Excluindo...' : 'Confirmar Exclusão'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
