import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import { ProductForm } from '../components/ProductForm';
import { produtoService } from '../services/produtoService';

export function CadastroProduto() {
  const navigate = useNavigate();
  const [carregando, setCarregando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState(null);

  const handleCadastrar = async (produtoDados) => {
    try {
      setCarregando(true);
      setErroEnvio(null);

      await produtoService.criarProduto(produtoDados);

      // Redireciona para a Home com sucesso
      navigate('/', { replace: true });
    } catch (err) {
      // Exibe erro sem perder os dados digitados no formulário
      setErroEnvio(
        err.message || 'Falha ao salvar produto na API. Verifique a conexão com o JSON Server.'
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Título da Página */}
      <div className="bg-pichau-card border border-pichau-border rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-pichau-red/20 border border-pichau-red/40 text-pichau-red">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Cadastrar Novo Produto
            </h1>
            <p className="text-xs sm:text-sm text-gray-400">
              Adicione um novo hardware ou periférico ao catálogo gamer Pichau.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-pichau-border/60">
          <ProductForm
            onSubmit={handleCadastrar}
            carregando={carregando}
            erroEnvio={erroEnvio}
            isEdicao={false}
          />
        </div>
      </div>
    </div>
  );
}
