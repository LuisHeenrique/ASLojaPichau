import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CarrinhoProvider } from './context/CarrinhoContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { DetalhesProduto } from './pages/DetalhesProduto';
import { Carrinho } from './pages/Carrinho';
import { CadastroProduto } from './pages/CadastroProduto';
import { EditarProduto } from './pages/EditarProduto';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="produto/:id" element={<DetalhesProduto />} />
            <Route path="carrinho" element={<Carrinho />} />
            <Route path="cadastro" element={<CadastroProduto />} />
            <Route path="editar/:id" element={<EditarProduto />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  );
}
