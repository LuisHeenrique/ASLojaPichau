import { useState, useRef, useEffect } from 'react';
import { Save, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProductForm({
  valoresIniciais = null,
  onSubmit,
  isEdicao = false,
  carregando = false,
  erroEnvio = null,
}) {
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    preco: '',
    imagem: '',
    estoque: '',
    categoria: 'Hardware',
  });

  const [erros, setErros] = useState({});

  // Refs para focar no primeiro campo inválido conforme exigência 4.5 e 5.3
  const nomeRef = useRef(null);
  const descricaoRef = useRef(null);
  const precoRef = useRef(null);
  const imagemRef = useRef(null);
  const estoqueRef = useRef(null);

  // Preenche dados quando estiver no modo de edição
  useEffect(() => {
    if (valoresIniciais) {
      setFormData({
        nome: valoresIniciais.nome || '',
        descricao: valoresIniciais.descricao || '',
        preco: valoresIniciais.preco !== undefined ? String(valoresIniciais.preco) : '',
        imagem: valoresIniciais.imagem || '',
        estoque: valoresIniciais.estoque !== undefined ? String(valoresIniciais.estoque) : '',
        categoria: valoresIniciais.categoria || 'Hardware',
      });
    }
  }, [valoresIniciais]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Limpa erro do campo alterado
    if (erros[name]) {
      setErros(prev => {
        const novos = { ...prev };
        delete novos[name];
        return novos;
      });
    }
  };

  const validar = () => {
    const novosErros = {};
    let primeiroCampoInvalido = null;

    // 1. Nome: Obrigatório, com pelo menos 3 caracteres
    if (!formData.nome.trim()) {
      novosErros.nome = 'O nome do produto é obrigatório.';
      primeiroCampoInvalido = primeiroCampoInvalido || nomeRef;
    } else if (formData.nome.trim().length < 3) {
      novosErros.nome = 'O nome deve conter pelo menos 3 caracteres.';
      primeiroCampoInvalido = primeiroCampoInvalido || nomeRef;
    }

    // 2. Descrição: Obrigatória
    if (!formData.descricao.trim()) {
      novosErros.descricao = 'A descrição do produto é obrigatória.';
      primeiroCampoInvalido = primeiroCampoInvalido || descricaoRef;
    }

    // 3. Preço: Número válido, maior que zero
    const precoNum = Number(formData.preco);
    if (!formData.preco || isNaN(precoNum)) {
      novosErros.preco = 'Informe um preço válido em formato numérico.';
      primeiroCampoInvalido = primeiroCampoInvalido || precoRef;
    } else if (precoNum <= 0) {
      novosErros.preco = 'O preço deve ser um valor maior que zero.';
      primeiroCampoInvalido = primeiroCampoInvalido || precoRef;
    }

    // 4. URL da imagem: Obrigatória e iniciada por http:// ou https://
    const urlPattern = /^https?:\/\/.+/i;
    if (!formData.imagem.trim()) {
      novosErros.imagem = 'A URL da imagem é obrigatória.';
      primeiroCampoInvalido = primeiroCampoInvalido || imagemRef;
    } else if (!urlPattern.test(formData.imagem.trim())) {
      novosErros.imagem = 'A URL da imagem deve iniciar com http:// ou https://';
      primeiroCampoInvalido = primeiroCampoInvalido || imagemRef;
    }

    // 5. Estoque: Número inteiro, maior ou igual a zero
    const estoqueNum = Number(formData.estoque);
    if (formData.estoque === '' || isNaN(estoqueNum)) {
      novosErros.estoque = 'Informe um número inteiro válido para o estoque.';
      primeiroCampoInvalido = primeiroCampoInvalido || estoqueRef;
    } else if (!Number.isInteger(estoqueNum) || estoqueNum < 0) {
      novosErros.estoque = 'O estoque deve ser um número inteiro maior ou igual a zero.';
      primeiroCampoInvalido = primeiroCampoInvalido || estoqueRef;
    }

    setErros(novosErros);

    // Foca o primeiro campo inválido com useRef
    if (primeiroCampoInvalido && primeiroCampoInvalido.current) {
      primeiroCampoInvalido.current.focus();
    }

    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    const payload = {
      nome: formData.nome.trim(),
      descricao: formData.descricao.trim(),
      preco: Number(formData.preco),
      imagem: formData.imagem.trim(),
      estoque: parseInt(formData.estoque, 10),
      categoria: formData.categoria || 'Hardware',
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Alerta de Erro de Requisição (sem perder o que foi digitado) */}
      {erroEnvio && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-red-950/80 border border-red-800 text-red-200 text-sm flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <span>{erroEnvio}</span>
        </div>
      )}

      {/* Campo: Nome */}
      <div>
        <label htmlFor="nome" className="block text-sm font-bold text-gray-200 mb-1.5">
          Nome do Produto <span className="text-pichau-red">*</span>
        </label>
        <input
          id="nome"
          name="nome"
          ref={nomeRef}
          type="text"
          value={formData.nome}
          onChange={handleChange}
          placeholder="Ex: Placa de Vídeo RTX 4070 Super 12GB"
          className={`w-full px-4 py-3 rounded-xl bg-pichau-dark border text-white placeholder-gray-500 focus:outline-none transition-colors ${
            erros.nome
              ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'
              : 'border-pichau-border focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20'
          }`}
          aria-invalid={!!erros.nome}
          aria-describedby={erros.nome ? 'erro-nome' : undefined}
        />
        {erros.nome && (
          <p id="erro-nome" role="alert" className="mt-1.5 text-xs text-red-400 font-semibold flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {erros.nome}
          </p>
        )}
      </div>

      {/* Grid: Preço, Estoque e Categoria */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Preço */}
        <div>
          <label htmlFor="preco" className="block text-sm font-bold text-gray-200 mb-1.5">
            Preço (R$) <span className="text-pichau-red">*</span>
          </label>
          <input
            id="preco"
            name="preco"
            ref={precoRef}
            type="number"
            step="0.01"
            min="0.01"
            value={formData.preco}
            onChange={handleChange}
            placeholder="Ex: 3499.90"
            className={`w-full px-4 py-3 rounded-xl bg-pichau-dark border text-white placeholder-gray-500 focus:outline-none transition-colors ${
              erros.preco
                ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'
                : 'border-pichau-border focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20'
            }`}
            aria-invalid={!!erros.preco}
            aria-describedby={erros.preco ? 'erro-preco' : undefined}
          />
          {erros.preco && (
            <p id="erro-preco" role="alert" className="mt-1.5 text-xs text-red-400 font-semibold flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {erros.preco}
            </p>
          )}
        </div>

        {/* Estoque */}
        <div>
          <label htmlFor="estoque" className="block text-sm font-bold text-gray-200 mb-1.5">
            Estoque (unidades) <span className="text-pichau-red">*</span>
          </label>
          <input
            id="estoque"
            name="estoque"
            ref={estoqueRef}
            type="number"
            step="1"
            min="0"
            value={formData.estoque}
            onChange={handleChange}
            placeholder="Ex: 10"
            className={`w-full px-4 py-3 rounded-xl bg-pichau-dark border text-white placeholder-gray-500 focus:outline-none transition-colors ${
              erros.estoque
                ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'
                : 'border-pichau-border focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20'
            }`}
            aria-invalid={!!erros.estoque}
            aria-describedby={erros.estoque ? 'erro-estoque' : undefined}
          />
          {erros.estoque && (
            <p id="erro-estoque" role="alert" className="mt-1.5 text-xs text-red-400 font-semibold flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {erros.estoque}
            </p>
          )}
        </div>

        {/* Categoria */}
        <div>
          <label htmlFor="categoria" className="block text-sm font-bold text-gray-200 mb-1.5">
            Categoria
          </label>
          <select
            id="categoria"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-pichau-dark border border-pichau-border text-white focus:outline-none focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20 transition-colors"
          >
            <option value="Hardware">Hardware</option>
            <option value="Periféricos">Periféricos</option>
            <option value="Monitores">Monitores</option>
            <option value="Armazenamento">Armazenamento</option>
            <option value="Refrigeração">Refrigeração</option>
            <option value="Gabinetes">Gabinetes</option>
          </select>
        </div>
      </div>

      {/* Campo: URL da Imagem */}
      <div>
        <label htmlFor="imagem" className="block text-sm font-bold text-gray-200 mb-1.5">
          URL da Imagem <span className="text-pichau-red">*</span>
        </label>
        <input
          id="imagem"
          name="imagem"
          ref={imagemRef}
          type="url"
          value={formData.imagem}
          onChange={handleChange}
          placeholder="https://exemplo.com/imagem-hardware.jpg"
          className={`w-full px-4 py-3 rounded-xl bg-pichau-dark border text-white placeholder-gray-500 focus:outline-none transition-colors ${
            erros.imagem
              ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'
              : 'border-pichau-border focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20'
          }`}
          aria-invalid={!!erros.imagem}
          aria-describedby={erros.imagem ? 'erro-imagem' : undefined}
        />
        {erros.imagem && (
          <p id="erro-imagem" role="alert" className="mt-1.5 text-xs text-red-400 font-semibold flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {erros.imagem}
          </p>
        )}
      </div>

      {/* Campo: Descrição */}
      <div>
        <label htmlFor="descricao" className="block text-sm font-bold text-gray-200 mb-1.5">
          Descrição Detalhada <span className="text-pichau-red">*</span>
        </label>
        <textarea
          id="descricao"
          name="descricao"
          ref={descricaoRef}
          rows={4}
          value={formData.descricao}
          onChange={handleChange}
          placeholder="Descreva as especificações técnicas, compatibilidade e características do produto gamer..."
          className={`w-full px-4 py-3 rounded-xl bg-pichau-dark border text-white placeholder-gray-500 focus:outline-none transition-colors resize-y ${
            erros.descricao
              ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30'
              : 'border-pichau-border focus:border-pichau-red focus:ring-2 focus:ring-pichau-red/20'
          }`}
          aria-invalid={!!erros.descricao}
          aria-describedby={erros.descricao ? 'erro-descricao' : undefined}
        />
        {erros.descricao && (
          <p id="erro-descricao" role="alert" className="mt-1.5 text-xs text-red-400 font-semibold flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {erros.descricao}
          </p>
        )}
      </div>

      {/* Botões de Ação */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-4 pt-4 border-t border-pichau-border">
        <Link
          to="/"
          className="w-full sm:w-auto px-6 py-3 rounded-xl border border-pichau-border text-gray-300 hover:text-white hover:bg-pichau-border/60 text-sm font-semibold transition-colors text-center flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Cancelar</span>
        </Link>

        <button
          type="submit"
          disabled={carregando}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-lg shadow-pichau-red/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-pichau-red"
        >
          <Save className="w-4 h-4" />
          <span>{carregando ? 'Salvando...' : isEdicao ? 'Salvar Alterações' : 'Cadastrar Produto'}</span>
        </button>
      </div>
    </form>
  );
}
