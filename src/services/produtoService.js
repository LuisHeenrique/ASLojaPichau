import { request } from './api';

/**
 * Camada de serviços para entidade Produto.
 * Nenhum componente consome fetch diretamente nem monta URLs.
 */
export const produtoService = {
  /**
   * Lista todos os produtos
   * @returns {Promise<Array>}
   */
  async getProdutos() {
    return await request('/produtos');
  },

  /**
   * Busca um produto pelo ID
   * @param {string|number} id
   * @returns {Promise<Object>}
   */
  async getProdutoPorId(id) {
    return await request(`/produtos/${id}`);
  },

  /**
   * Cria um novo produto
   * @param {Object} produtoDados
   * @returns {Promise<Object>}
   */
  async criarProduto(produtoDados) {
    return await request('/produtos', {
      method: 'POST',
      body: JSON.stringify(produtoDados),
    });
  },

  /**
   * Atualiza um produto existente
   * @param {string|number} id
   * @param {Object} produtoDados
   * @returns {Promise<Object>}
   */
  async atualizarProduto(id, produtoDados) {
    return await request(`/produtos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(produtoDados),
    });
  },

  /**
   * Remove um produto pelo ID
   * @param {string|number} id
   * @returns {Promise<boolean>}
   */
  async excluirProduto(id) {
    return await request(`/produtos/${id}`, {
      method: 'DELETE',
    });
  },
};
