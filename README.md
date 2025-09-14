🛒 REACT Redux E-Commerce App

Este projeto é um e-commerce simples desenvolvido em React utilizando Redux e Redux Toolkit. O objetivo foi criar uma loja online onde é possível adicionar produtos ao carrinho, controlar quantidades e calcular o valor total, praticando o gerenciamento de estado global com Redux.

🚀 O que aprendi

Durante o desenvolvimento deste projeto, aprendi a:

⚛️ Criar componentes funcionais no React, como ProductList e ShoppingCart.

🧠 Gerenciar estado global com Redux Toolkit usando createSlice e configureStore.

🔄 Desenvolver ações e reducers para adicionar, remover e atualizar produtos no carrinho (addItemToCart, removeItemFromCart, increaseItemQuantity, decreaseItemQuantity, clearCart).

📝 Usar useSelector e useDispatch para ler o estado global e enviar ações do Redux nos componentes React.

💻 Calcular valores derivados do estado, como o valor total do carrinho, usando reduce.

🎨 Estilizar componentes com CSS, criando uma interface limpa e funcional.

🛠️ Configurar a store Redux e fornecer acesso global usando <Provider> no ponto de entrada main.jsx.

📦 Integrar React + Redux de forma eficiente, mantendo a lógica do carrinho centralizada e desacoplada da interface.

🌐 Publicar o projeto no GitHub, aprendendo a usar Git, commits, branches e conexão com repositório remoto via token.

📂 Estrutura do projeto
react-redux-ecommerce-app/
│
├── src/
│   ├── Components/
│   │   ├── CartSlice.jsx      # Estado global do carrinho
│   │   ├── ProductList.jsx    # Lista de produtos
│   │   └── ShoppingCart.jsx   # Carrinho de compras
│   ├── App.jsx                # Componente principal
│   ├── store.js               # Configuração da store Redux
│   └── main.jsx               # Ponto de entrada da aplicação
├── package.json
├── index.html
├── index.css
└── README.md

▶️ Como executar

Clone o repositório:

git clone https://github.com/Douglas-Pedroso/REACT-REDUX-E-Commerce-APP.git


Acesse a pasta:

cd REACT-REDUX-E-Commerce-APP


Instale as dependências:

npm install


Rode o projeto:

npm start


O app estará disponível em http://localhost:3000
 🎉

🖼️ Funcionalidades

Listagem de produtos com botão “Adicionar ao Carrinho”.

Controle de quantidade de cada produto no carrinho (+ / -).

Remoção de produtos individuais ou limpeza total do carrinho.

Cálculo automático do valor total dos produtos no carrinho.

Estado global centralizado usando Redux Toolkit, garantindo consistência em toda a aplicação.

📚 Próximos Passos

Salvar os dados do carrinho em localStorage ou backend.

Adicionar validação de estoque para cada produto.

Criar filtros e categorias de produtos.

Melhorar o design e responsividade da interface.

✍️ Autor: Douglas Pedroso
🔗 GitHub: Douglas-Pedroso
📖 Créditos do projeto base: Curso de React + Redux da IBM
