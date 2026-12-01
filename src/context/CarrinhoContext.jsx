import { createContext, useState, useEffect } from 'react';

export const CarrinhoContext = createContext();

const STORAGE_KEY = '@pichau_carrinho_v1';

export function CarrinhoProvider({ children }) {
  // Inicializa o carrinho com dados persistidos no localStorage (funcionalidade bônus)
  const [itens, setItens] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      return salvo ? JSON.parse(salvo) : [];
    } catch {
      return [];
    }
  });

  // Salva no localStorage sempre que houver alteração
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
    } catch (e) {
      console.error('Falha ao salvar carrinho no localStorage', e);
    }
  }, [itens]);

  /**
   * Adiciona um produto ao carrinho respeitando o estoque.
   * Faz comparação segura de IDs (String(a) === String(b)) devido à variação do JSON Server.
   */
  const adicionarAoCarrinho = (produto, qtd = 1) => {
    if (!produto || produto.estoque <= 0) {
      return { success: false, message: 'Produto esgotado no estoque.' };
    }

    const itemExistente = itens.find(item => String(item.id) === String(produto.id));
    const quantidadeAtual = itemExistente ? itemExistente.quantidade : 0;
    const novaQuantidade = quantidadeAtual + qtd;

    if (novaQuantidade > produto.estoque) {
      return {
        success: false,
        message: `Estoque máximo atingido (${produto.estoque} un disponíveis).`,
      };
    }

    if (itemExistente) {
      setItens(prev =>
        prev.map(item =>
          String(item.id) === String(produto.id)
            ? { ...item, quantidade: novaQuantidade, estoque: produto.estoque, preco: produto.preco }
            : item
        )
      );
    } else {
      setItens(prev => [
        ...prev,
        {
          id: produto.id,
          nome: produto.nome,
          preco: Number(produto.preco),
          imagem: produto.imagem,
          estoque: Number(produto.estoque),
          quantidade: qtd,
        },
      ]);
    }

    return { success: true, message: 'Produto adicionado ao carrinho!' };
  };

  /**
   * Altera a quantidade de um item existente.
   * Diminui até o mínimo de 1 e bloqueia aumento que supere o estoque.
   */
  const alterarQuantidade = (id, novaQtd) => {
    setItens(prev =>
      prev.map(item => {
        if (String(item.id) !== String(id)) return item;

        // Limita ao mínimo de 1
        if (novaQtd < 1) return { ...item, quantidade: 1 };

        // Limita ao estoque máximo
        if (novaQtd > item.estoque) {
          return { ...item, quantidade: item.estoque };
        }

        return { ...item, quantidade: novaQtd };
      })
    );
  };

  /**
   * Remove um item específico do carrinho.
   */
  const removerDoCarrinho = (id) => {
    setItens(prev => prev.filter(item => String(item.id) !== String(id)));
  };

  /**
   * Esvazia todo o carrinho.
   */
  const limparCarrinho = () => {
    setItens([]);
  };

  /**
   * Obtém a quantidade atual de um produto no carrinho pelo ID.
   */
  const obterQuantidadeNoCarrinho = (id) => {
    const item = itens.find(i => String(i.id) === String(id));
    return item ? item.quantidade : 0;
  };

  /**
   * Regra de negócio: Se um produto for excluído da API, ele sai do carrinho.
   */
  const removerProdutoExcluido = (id) => {
    removerDoCarrinho(id);
  };

  /**
   * Regra de negócio: Se o estoque for editado e ficar menor que a quantidade no carrinho,
   * ajusta para o novo estoque ou remove se estoque for zero.
   */
  const sincronizarComEstoque = (produtoAtualizado) => {
    if (!produtoAtualizado) return;

    setItens(prev => {
      const existe = prev.find(item => String(item.id) === String(produtoAtualizado.id));
      if (!existe) return prev;

      if (produtoAtualizado.estoque <= 0) {
        // Estoque zerou: remove do carrinho
        return prev.filter(item => String(item.id) !== String(produtoAtualizado.id));
      }

      return prev.map(item => {
        if (String(item.id) === String(produtoAtualizado.id)) {
          return {
            ...item,
            nome: produtoAtualizado.nome,
            preco: Number(produtoAtualizado.preco),
            imagem: produtoAtualizado.imagem,
            estoque: Number(produtoAtualizado.estoque),
            quantidade: Math.min(item.quantidade, Number(produtoAtualizado.estoque)),
          };
        }
        return item;
      });
    });
  };

  // Total de itens individuais somados
  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0);

  // Valor total da compra
  const valorTotal = itens.reduce((acc, item) => acc + item.quantidade * item.preco, 0);

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarAoCarrinho,
        alterarQuantidade,
        removerDoCarrinho,
        limparCarrinho,
        obterQuantidadeNoCarrinho,
        removerProdutoExcluido,
        sincronizarComEstoque,
        totalItens,
        valorTotal,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}
