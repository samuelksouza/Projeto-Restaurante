# 🍔 Pojos Hermanos

Projeto de desenvolvimento de um site para um restaurante fictício, criado com o objetivo de praticar e aprimorar conhecimentos em desenvolvimento web full-stack (HTML, CSS, JavaScript, Node.js/Express).

## 📌 Sobre o projeto

O Pojos Hermanos é um projeto completo de site institucional e comercial para um restaurante, com:
- **Frontend**: HTML5 semântico, CSS3 moderno (variáveis CSS, Grid, Flexbox), JavaScript vanilla (ES6+)
- **Backend**: Node.js + Express com API REST
- **Persistência**: Arquivos JSON (simulando banco de dados)

## 🚀 Tecnologias utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Armazenamento**: JSON files (data/)

## 📂 Estrutura do projeto

```text
Projeto-Restaurante/
│
├── index.html                 # Página inicial
├── server.js                  # Servidor Express + API REST
├── package.json
├── Readme.md
│
├── PAGES/                     # Páginas HTML
│   ├── cardapio.html          # Cardápio com botões "Comprar"
│   ├── sobre.html             # Sobre o restaurante
│   ├── pedido.html            # Carrinho e finalização de pedido
│   ├── contato.html           # Formulário de contato
│   └── avaliacoes.html        # Avaliações dos clientes
│
├── CSS/
│   └── style.css              # Estilos globais + componentes
│
├── JS/                        # JavaScript por página
│   ├── api.js                 # Configuração da API (porta 3100) + helper de fetch
│   ├── animacoes.js           # Animações: scroll, progresso e feedback
│   ├── cardapio.js            # Adiciona itens ao carrinho (localStorage)
│   ├── pedido.js              # Gerencia carrinho, calcula totais, envia pedido
│   ├── avaliacoes.js          # Carrega/envia avaliações via API
│   └── contato.js             # Envia formulário de contato via API
│
├── IMAGES/                    # Imagens dos produtos
│   ├── hambúrguer.webp            # Fotos em WebP de alta resolução
│   ├── tacos.webp
│   ├── batata.webp
│   ├── burrito.webp
│   ├── nachos.webp
│   ├── quesadilla.webp
│   ├── combo.webp
│   ├── milkshake.webp
│   ├── restaurante.webp
│   ├── restaurante-entrada.webp
│   ├── bebidas.webp
│   ├── chef.webp
│   ├── atendimento.webp
│   ├── salgados.webp
│   └── mapa.svg                   # Mapa ilustrativo com link para o Google Maps
│
└── data/                      # Persistência JSON (criada automaticamente)
    ├── menu.json              # Cardápio
    ├── pedidos.json           # Pedidos realizados
    ├── avaliacoes.json        # Avaliações dos clientes
    └── contatos.json          # Mensagens de contato
```

## 📄 Páginas do projeto

| Página | Descrição | Funcionalidades JS |
|--------|-----------|-------------------|
| **Início** (`index.html`) | Apresentação do restaurante | - |
| **Cardápio** (`cardapio.html`) | Lista de produtos com preços | Adiciona ao carrinho (localStorage) |
| **Sobre** (`sobre.html`) | História do restaurante | - |
| **Pedidos** (`pedido.html`) | Carrinho + finalização | Gerencia quantidades, calcula totais, POST /pedidos |
| **Contato** (`contato.html`) | Formulário + informações | POST /contato |
| **Avaliações** (`avaliacoes.html`) | Lista + formulário | GET/POST /avaliacoes |

## 🎯 API Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/menu` | Lista itens do cardápio |
| POST | `/pedidos` | Cria novo pedido `{ itens: [{id, nome, preco, quantidade}] }` |
| GET | `/avaliacoes` | Lista todas as avaliações |
| POST | `/avaliacoes` | Cria avaliação `{ nome, nota (1-5), comentario }` |
| POST | `/contato` | Recebe mensagem `{ nome, email, mensagem }` |

## 🔧 Como executar

### Pré-requisitos
- Node.js 18+ instalado

### Passos

1. Clone este repositório:
```bash
git clone https://github.com/samuelksouza/Projeto-Restaurante.git
cd Projeto-Restaurante
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
npm start
# ou
node server.js
```

4. Acesse no navegador:
```
http://localhost:3100/PAGES/avaliacoes.html
```

> A API roda na porta **3100** para não conflitar com o Live Server/Live Preview do VS Code (portas 5501 e 3000). Se preferir usar o Live Server (5501) para abrir as páginas, deixe `npm start` rodando: o JavaScript das páginas chama a API em `http://localhost:3100` automaticamente.

## 📌 Funcionalidades implementadas

### Frontend
- [x] Navegação entre páginas (header consistente)
- [x] Cardápio responsivo com Grid CSS
- [x] Carrinho de compras com localStorage
- [x] Controle de quantidade (+/−, remover)
- [x] Cálculo automático de subtotal, taxa de entrega, total
- [x] Formulários validados (HTML5 + JS)
- [x] Feedback visual ao usuário (alertas, loading states)
- [x] Design responsivo (mobile-first)
- [x] Acessibilidade (foco visível, semântica, ARIA)
- [x] Conteúdo extra (galeria de fotos, história, valores, FAQ e mapa ilustrativo)
- [x] Fotos locais em WebP de alta resolução (funcionam sem internet)
- [x] Animações dinâmicas (revelação ao rolar, barra de progresso, hover e feedback)

### Backend
- [x] API REST com Express
- [x] Validação de entrada em todas as rotas
- [x] Persistência em arquivos JSON
- [x] Tratamento de erros com códigos HTTP apropriados
- [x] CORS implícito (mesma origem)
- [x] Servir arquivos estáticos

## 🎨 Design System (CSS)

Variáveis definidas em `:root`:
- `--color-primary: #8f1d14` (vermelho principal)
- `--color-primary-dark: #68150f` (hover botões)
- `--color-accent: #f2c94c` (dourado - foco/destaque)
- `--color-background: #fffaf0` (fundo quente)
- `--color-surface: #ffffff` (cards)
- `--color-text: #292522` (texto principal)
- `--color-muted: #625a54` (texto secundário)
- `--color-border: #d8d0c8` (bordas)
- `--content-width: 1100px` (largura máxima)

## 📌 Status do projeto

✅ **Completo e funcional** - Pronto para uso e expansão.

## 👨‍💻 Desenvolvedor

Desenvolvido por **Samuel Kalebe, Geovanne, Davy, Arthur**.

---

Projeto desenvolvido para fins educacionais e de aprendizado em desenvolvimento web full-stack.