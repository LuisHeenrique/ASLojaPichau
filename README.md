# PICHAU GAMER | Mini E-commerce com React & JSON Server

> **Avaliação Semestral (AS) de Desenvolvimento Frontend**  
> **Formato de Entrega:** Individual  
> **Aluno:** Luis Henrique Cardoso  
> **Tema:** Mini E-commerce de Hardware e Informática inspirado na identidade visual da **Pichau**  

---

## 1. Descrição do Projeto e Tecnologias

Aplicação frontend desenvolvida em React que simula uma loja virtual gamer de alta performance. O projeto integra conceitos fundamentais do desenvolvimento web moderno: componentização, roteamento declarativo, gerenciamento de estado global com Context API, hooks personalizados, consumo de API REST simulada com `fetch` nativo, validação estrita de formulários e estilização responsiva com TailwindCSS no padrão escuro gamer (dark mode com acentos em vermelho).

### Tecnologias e Versões Fixadas
- **React:** `19.3.1` (Vite 8.4.0)
- **JSON Server:** `0.17.4` (Versão fixada no `package.json` para garantia de compatibilidade e IDs numéricos)
- **React Router DOM:** `7.18.7`
- **TailwindCSS:** `3.4.19` (com PostCSS e Autoprefixer)
- **Lucide React:** `1.84.0` (Ícones SVG acessíveis)

---

## 2. Como Rodar o Projeto

O projeto roda com dois comandos independentes (um para a API simulada e outro para o frontend).

### Pré-requisitos
- **Node.js** (v18 ou superior)
- **npm** (v9 ou superior)

### Passo a Passo

1. **Instalar as dependências:**
   ```bash
   npm install
   ```

2. **Iniciar a API simulada (JSON Server):**
   ```bash
   npm run server
   ```
   > A API estará acessível em `http://localhost:3001/produtos`. O arquivo `db.json` na raiz contém o catálogo inicial com 10 produtos.

3. **Iniciar o Frontend (Vite):**
   Em outro terminal, execute:
   ```bash
   npm run dev
   ```
   > A aplicação estará acessível em `http://localhost:5173`.

---

## 3. Estrutura de Pastas e Fluxo de Navegação

```text
ASJuliano/
├── db.json                      # Banco de dados simulado da API
├── package.json                 # Dependências e scripts dev/server
├── tailwind.config.js           # Paleta de cores Pichau Gamer
├── index.html                   # Documento principal HTML5
├── src/
│   ├── main.jsx                 # Ponto de entrada do React
│   ├── App.jsx                  # Configuração de rotas e Context Provider
│   ├── index.css                # Diretivas Tailwind e scrollbar customizada
│   ├── services/
│   │   ├── api.js               # Constante da URL da API e wrapper fetch nativo
│   │   └── produtoService.js    # CRUD centralizado (GET, POST, PUT, DELETE)
│   ├── context/
│   │   └── CarrinhoContext.jsx  # Estado global do carrinho e regras de estoque
│   ├── hooks/
│   │   └── useCarrinho.js       # Hook customizado de consumo do carrinho
│   ├── components/
│   │   ├── Header.jsx           # Cabeçalho gamer com contador de itens
│   │   ├── Footer.jsx           # Rodapé informativo com vantagens gamer
│   │   ├── Layout.jsx           # Componente de layout comum com Outlet
│   │   ├── ProductCard.jsx      # Card com badges de estoque, preços e ações
│   │   ├── ProductForm.jsx      # Formulário reutilizado (Cadastro & Edição)
│   │   ├── LoadingSpinner.jsx   # Indicador visual de carregamento
│   │   └── ErrorMessage.jsx     # Mensagem amigável com 'Tentar novamente'
│   └── pages/
│       ├── Home.jsx             # Listagem de produtos (rota /)
│       ├── DetalhesProduto.jsx  # Visão detalhada (rota /produto/:id)
│       ├── Carrinho.jsx         # Gerenciamento do carrinho (rota /carrinho)
│       ├── CadastroProduto.jsx  # Formulário de novo item (rota /cadastro)
│       ├── EditarProduto.jsx    # Edição de produto (rota /editar/:id)
│       └── NotFound.jsx         # Rota coringa 404 (rota *)
```

### Fluxo de Navegação entre Rotas
```
                 ┌────────────────────────────────┐
                 │       Header & Layout          │
                 │   (Presente em todas rotas)    │
                 └───────────────┬────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         ▼                       ▼                       ▼
      Home (/)         Carrinho (/carrinho)    Cadastro (/cadastro)
         │                       │                       │
 ┌───────┴───────┐               │                  (Redireciona)
 ▼               ▼               ▼                       │
Detalhes       Editar        Finalizar                   ▼
(/produto/:id) (/editar/:id)  Pedido                   Home (/)
```

---

## 4. Uso da Context API (Gerenciamento do Carrinho)

### Como foi criado
Criado através do `createContext` no arquivo `src/context/CarrinhoContext.jsx` e encapsulado pelo componente `CarrinhoProvider`, que envolve toda a árvore de rotas no `App.jsx`. O acesso ao contexto é feito exclusivamente pelo hook customizado `useCarrinho()`.

### Dados Armazenados
- `itens`: Vetor de objetos contendo `{ id, nome, preco, imagem, estoque, quantidade }`.
- `totalItens`: Total numérico somado de itens no carrinho (exibido no badge do Header).
- `valorTotal`: Soma monetária de `quantidade * preco`.

### Operações Disponíveis
- `adicionarAoCarrinho(produto, qtd)`: Valida se o estoque é suficiente e incrementa a quantidade ou insere o produto.
- `alterarQuantidade(id, novaQtd)`: Respeita o limite do estoque e o piso mínimo de 1 unidade.
- `removerDoCarrinho(id)`: Remove o item do carrinho.
- `limparCarrinho()`: Esvazia o carrinho.
- `removerProdutoExcluido(id)`: Remove automaticamente do carrinho produtos que foram excluídos da API.
- `sincronizarComEstoque(produto)`: Se um produto for editado na API com novo estoque menor que o carrinho, a quantidade é reajustada ou o item é removido caso o estoque tenha zerado.

### Componentes que Consomem o Carrinho
1. **Header:** Exibe o badge numérico em tempo real com a contagem total de itens.
2. **ProductCard & Home:** Remove o item do carrinho caso o usuário exclua o produto.
3. **DetalhesProduto:** Permite adicionar ao carrinho, bloqueia se atingir o estoque e exibe alertas.
4. **Carrinho:** Renderiza a listagem completa, cálculo de subtotais, botões `+`/`-`, exclusão e limpeza.
5. **EditarProduto:** Sincroniza a quantidade do carrinho ao alterar o estoque na edição.

---

## 5. Consumo da API e Serviços

Todas as chamadas à API estão isoladas em `src/services/`. **Nenhum componente monta URLs ou utiliza `fetch` diretamente.**

- **Endereço Centralizado:** `API_BASE_URL` definido em `src/services/api.js`.
- **Biblioteca:** `fetch` nativo com tratamento de erros de rede (JSON Server desligado) e conversão de status.

### Endpoints e Métodos

| Ação | Método | Endpoint | Exemplo de Uso |
| :--- | :--- | :--- | :--- |
| Listar produtos | `GET` | `/produtos` | `produtoService.getProdutos()` |
| Buscar por ID | `GET` | `/produtos/:id` | `produtoService.getProdutoPorId(id)` |
| Cadastrar produto | `POST` | `/produtos` | `produtoService.criarProduto(dados)` |
| Editar produto | `PUT` | `/produtos/:id` | `produtoService.atualizarProduto(id, dados)` |
| Excluir produto | `DELETE` | `/produtos/:id` | `produtoService.excluirProduto(id)` |

### Tratamento de Estados da Interface
- **Carregando (Loading):** Indicador animado com `LoadingSpinner` enquanto o `fetch` está em andamento.
- **Erro:** Componente `ErrorMessage` exibido quando a API está desligada ou indisponível, acompanhado de botão interativo **"Tentar novamente"**.
- **Lista Vazia:** Componente informativo caso não existam produtos cadastrados ou caso a busca não retorne resultados.
- **Produto Não Encontrado:** Caso o `id` da rota `/produto/:id` não exista, exibe tela de alerta com link para retornar à Home sem quebrar a aplicação.

---

## 6. Regras de Negócio e Validações

### Regras de Estoque
1. **Produto Esgotado (`estoque === 0`):** Exibe o selo **"ESGOTADO"** no card, desativa o botão "Adicionar ao carrinho" na tela de detalhes e bloqueia qualquer inserção.
2. **Estoque Baixo (`estoque <= 2`):** Exibe alerta visual no card ("Restam X un").
3. **Limite no Carrinho:** A quantidade não pode ultrapassar o estoque cadastrado. Ao atingir o limite, o botão `+` é desativado e uma mensagem em destaque é exibida (`role="alert"`).
4. **Exclusão de Produto:** Ao excluir um produto via DELETE na Home, ele é automaticamente expurgado do carrinho.
5. **Edição de Estoque:** Ao alterar o estoque de um item para um número menor que o do carrinho, a quantidade é recalculada automaticamente.

### Validações do Formulário de Produto
Reaproveitado integralmente entre Cadastro (`/cadastro`) e Edição (`/editar/:id`):
- **Nome:** Obrigatório e com no mínimo 3 caracteres.
- **Descrição:** Obrigatória.
- **Preço:** Obrigatório, numérico e estritamente maior que zero (`> 0`).
- **URL da Imagem:** Obrigatória e deve iniciar com `http://` ou `https://`.
- **Estoque:** Obrigatório, número inteiro maior ou igual a zero (`>= 0`).
- **Comportamento em Erro:** O envio é bloqueado, as mensagens são anunciadas abaixo de cada campo correspondente e o **foco do teclado é direcionado automaticamente para o primeiro campo inválido através de `useRef`**.
- **Persistência em Falha:** Se a requisição à API falhar, os dados preenchidos pelo usuário são preservados no formulário.

---

## 7. Decisões Técnicas e Dificuldades Encontradas

Optou-se por utilizar o TailwindCSS puro com uma paleta temática escura (dark mode com acentos em vermelho e badges dinâmicos de 15% OFF no PIX e parcelamento em 12x), inspirada nas maiores varejistas gamers do Brasil (Pichau). 

A principal decisão técnica envolveu garantir a compatibilidade entre os IDs gerados pelo JSON Server (que podem alternar entre `number` e `string`), implementando verificações com `String(item.id) === String(produto.id)` em toda a Context API e camada de serviços. A sincronização de estado entre a remoção/edição na API e o estado do carrinho no Context API foi resolvida com funções dedicadas de sincronização disparadas nos hooks de mutação.

---

## 8. Declaração de Uso de Ferramentas de IA

Em conformidade com a seção 7 do enunciado da disciplina:
- **Ferramentas utilizadas:** Google Antigravity / Gemini 3.8.
- **Finalidade:** Apoio na estruturação inicial dos componentes, auxílio na estilização Tailwind dos cards gamers e elaboração da documentação técnica conforme os critérios de avaliação. O código e toda a lógica de estado, hooks e rotas foram integralmente revisados e compreendidos pelo aluno para apresentação e arguição com o professor.

---

## 9. Funcionalidades Opcionais Implementadas (Bônus)

1. **Carrinho no LocalStorage:** O carrinho sobrevive ao recarregamento de página via `localStorage`.
2. **Busca e Filtro por Categoria:** Barra de pesquisa em tempo real por nome/descrição e dropdown de categorias gamer na Home.
3. **Ordenação de Preços:** Ordenação rápida por menor preço, maior preço e ordem alfabética.
4. **Finalização de Pedido Simulada:** Botão de checkout no carrinho com tela comemorativa de pedido realizado com sucesso.

---

## 10. Capturas de Tela Obrigatórias

### 1. Home com a listagem de produtos (incluindo produto esgotado)
![Home com produtos e esgotado](docs/screenshots/01-home.png)  
*Legenda: Listagem da Home exibindo os cards no estilo gamer, preços no PIX e o selo "ESGOTADO" na RTX 4090.*

### 2. Home em tela de celular (Mobile ~375px)
![Home no celular - topo](docs/screenshots/02-mobileresponsivo.png)  
![Home no celular - listagem](docs/screenshots/02-mobileresponsivo2.png)  
*Legenda: Layout responsivo adaptado para smartphones com menu hambúrguer e grid em coluna única.*

### 3. Detalhes de um produto
![Detalhes do produto](docs/screenshots/03-detalhes-produto.png)  
*Legenda: Tela de detalhes com foto ampliada, especificações completas, cálculo de parcelamento e botão de compra.*

### 4. Cadastro com o formulário preenchido corretamente
![Cadastro correto](docs/screenshots/04-cadastro-sucesso.png)  
*Legenda: Formulário preenchido com dados válidos pronto para submissão via POST.*

### 5. Cadastro com erros de validação exibidos
![Cadastro com erros](docs/screenshots/05-cadastro-erros.png)  
*Legenda: Validações disparadas com mensagens abaixo de cada campo e foco automático no primeiro campo inválido via useRef.*

### 6. Edição de um produto existente
![Edição de produto](docs/screenshots/06-editar-produto.png)  
*Legenda: Tela de edição (/editar/:id) reaproveitando o formulário com dados pré-carregados da API.*

### 7. Confirmação de exclusão de um produto
![Confirmação de exclusão](docs/screenshots/07-confirmar-exclusao.png)  
*Legenda: Modal de confirmação solicitando aval antes de enviar requisição DELETE para a API.*

### 8. Carrinho com itens adicionados
![Carrinho com itens](docs/screenshots/08-carrinho-itens.png)  
*Legenda: Carrinho exibindo itens, quantidade, controles +/-, subtotais, resumo do pedido e total à vista no PIX.*

### 9. Carrinho com a mensagem de estoque máximo atingido
![Estoque máximo no carrinho](docs/screenshots/09-carrinho-estoque-maximo.png)  
*Legenda: Botão + bloqueado e mensagem de alerta exibida ao atingir a quantidade máxima disponível em estoque.*

### 10. Estado de erro da API (JSON Server desligado)
![Erro da API desligada](docs/screenshots/10-api-desligada.png)  
*Legenda: Mensagem amigável com botão "Tentar novamente" exibida quando a API está fora do ar.*

### 11. Página 404 (Rota inexistente)
![Página 404](docs/screenshots/11-pagina-404.png)  
*Legenda: Rota coringa temática orientando o usuário com link de retorno para a página inicial.*
