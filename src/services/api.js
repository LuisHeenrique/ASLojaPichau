/**
 * Endereço base da API simulada com JSON Server.
 * Definido em um único ponto da aplicação conforme o requisito 2.2 do enunciado.
 */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Função utilitária centralizada para chamadas HTTP usando fetch nativo.
 * Garante tratamento de erros uniforme e status de resposta.
 */
export async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Recurso não encontrado (404)');
      }
      throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
    }

    // Se for DELETE ou status 204 No Content, não faz parse de JSON
    if (response.status === 204 || options.method === 'DELETE') {
      return true;
    }

    return await response.json();
  } catch (error) {
    // Trata erros de rede (ex: JSON Server desligado)
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Falha de conexão com a API. Verifique se o JSON Server está rodando.');
    }
    throw error;
  }
}
