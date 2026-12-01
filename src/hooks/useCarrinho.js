import { useContext } from 'react';
import { CarrinhoContext } from '../context/CarrinhoContext';

/**
 * Hook customizado para consumir o estado global do Carrinho.
 * Lança erro caso seja utilizado fora do CarrinhoProvider.
 */
export function useCarrinho() {
  const context = useContext(CarrinhoContext);

  if (!context) {
    throw new Error('useCarrinho deve ser utilizado dentro de um CarrinhoProvider');
  }

  return context;
}
