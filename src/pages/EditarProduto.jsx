import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Edit3, ArrowLeft } from 'lucide-react';
import { ProductForm } from '../components/ProductForm';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { produtoService } from '../services/produtoService';
import { useCarrinho } from '../hooks/useCarrinho';

export function EditarProduto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produto, setProduto] = useState(null);
  const [carregandoDados, setCarregandoDados] = useState(true);
  const [carregandoSalvar, setCarregandoSalvar] = useState(false);
  const [erroCarregamento, setErroCarregamento] = useState(null);
  const [erroEnvio, setErroEnvio] = useState(null);

  const { sincronizarComEstoque } = useCarrinho();

  const carregarProduto = useCallback(async () => {
    try {
      setCarregandoDados(true);
      setErroCarregamento(null);
      const dados = await produtoService.getProdutoPorId(id);
      if (!dados || !dados.nome) {
        throw new Error('Produto não encontrado para edição.');
      }
      setProduto(dados);
    } catch (err) {
      setErroCarregamento(err.message || 'Erro ao carregar dados do produto');
    } finally {
      setCarregandoDados(false);
    }
  }, [id]);

  useEffect(() => {
    carregarProduto();
  }, [carregarProduto]);

  const handleSalvarEdicao = async (produtoAtualizado) => {
    try {
      setCarregandoSalvar(true);
      setErroEnvio(null);

      const dadosSalvos = await produtoService.atualizarProduto(id, produtoAtualizado);

      // Regra de negócio: Sincroniza estoque com o carrinho se estiver nele
      sincronizarComEstoque({ id, ...dadosSalvos });

      // Redireciona para a Home com sucesso
      navigate('/', { replace: true });
    } catch (err) {
      setErroEnvio(
        err.message || 'Falha ao atualizar o produto na API. Tente novamente.'
      );
    } finally {
      setCarregandoSalvar(false);
    }
  };

  if (carregandoDados) {
    return <LoadingSpinner mensagem="Carregando dados do produto para edição..." />;
  }

  if (erroCarregamento) {
    return (
      <ErrorMessage
        titulo="Não foi possível abrir a edição"
        mensagem={erroCarregamento}
        onTentarNovamente={carregarProduto}
      />
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para a Loja</span>
        </Link>
      </div>

      <div className="bg-pichau-card border border-pichau-border rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-blue-950/60 border border-blue-800 text-blue-400">
            <Edit3 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Editar Produto #{id}
            </h1>
            <p className="text-xs sm:text-sm text-gray-400">
              Atualize as informações, preços ou estoque deste item.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-pichau-border/60">
          <ProductForm
            valoresIniciais={produto}
            onSubmit={handleSalvarEdicao}
            carregando={carregandoSalvar}
            erroEnvio={erroEnvio}
            isEdicao={true}
          />
        </div>
      </div>
    </div>
  );
}
