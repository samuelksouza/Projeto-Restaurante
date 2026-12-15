// Pedidos - Pojos Hermanos
// Gerencia carrinho, exibe itens, calcula totais e envia pedido

const listaProdutos = document.querySelector(".lista-produtos");
const subtotalEl = document.querySelector(".subtotal p");
const entregaEl = document.querySelector(".entrega p");
const totalEl = document.querySelector(".total h3");
const btnFinalizar = document.querySelector(".btn-finalizar");

const TAXA_ENTREGA = 5.0;

function formatarMoeda(valor) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function renderizarCarrinho() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  if (carrinho.length === 0) {
    listaProdutos.innerHTML = "<p>Seu carrinho está vazio.</p>";
    atualizarTotais(0);
    return;
  }

  listaProdutos.innerHTML = "";

  carrinho.forEach((item, index) => {
    const itemEl = document.createElement("div");
    itemEl.className = "item-carrinho";
    itemEl.innerHTML = `
      <div class="item-info">
        <h4>${item.nome}</h4>
        <p>${formatarMoeda(item.preco)} cada</p>
      </div>
      <div class="item-controles">
        <button class="btn-qtd" data-index="${index}" data-acao="diminuir">−</button>
        <span class="quantidade">${item.quantidade}</span>
        <button class="btn-qtd" data-index="${index}" data-acao="aumentar">+</button>
        <button class="btn-remover" data-index="${index}">Remover</button>
      </div>
      <div class="item-subtotal">${formatarMoeda(item.preco * item.quantidade)}</div>
    `;
    listaProdutos.appendChild(itemEl);
  });

  // Adiciona event listeners para botões de quantidade
  document.querySelectorAll(".btn-qtd").forEach((btn) => {
    btn.addEventListener("click", alterarQuantidade);
  });

  document.querySelectorAll(".btn-remover").forEach((btn) => {
    btn.addEventListener("click", removerItem);
  });

  const subtotal = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
  atualizarTotais(subtotal);
}

function atualizarTotais(subtotal) {
  const entrega = subtotal > 0 ? TAXA_ENTREGA : 0;
  const total = subtotal + entrega;

  subtotalEl.textContent = `Subtotal: ${formatarMoeda(subtotal)}`;
  entregaEl.textContent = `Taxa de entrega: ${formatarMoeda(entrega)}`;
  totalEl.textContent = `Total: ${formatarMoeda(total)}`;
}

function alterarQuantidade(e) {
  const index = parseInt(e.target.dataset.index);
  const acao = e.target.dataset.acao;

  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  if (acao === "aumentar") {
    carrinho[index].quantidade += 1;
  } else if (acao === "diminuir") {
    carrinho[index].quantidade -= 1;
    if (carrinho[index].quantidade <= 0) {
      carrinho.splice(index, 1);
    }
  }

  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
}

function removerItem(e) {
  const index = parseInt(e.target.dataset.index);

  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho.splice(index, 1);

  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
}

async function finalizarPedido() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  btnFinalizar.disabled = true;
  btnFinalizar.textContent = "Enviando...";

  try {
    const resultado = await apiFetch("/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itens: carrinho }),
    });

    alert("Pedido realizado com sucesso! Número: " + resultado.pedidoId);
    localStorage.removeItem("carrinho");
    renderizarCarrinho();
  } catch (erro) {
    alert("Erro: " + erro.message);
  } finally {
    btnFinalizar.disabled = false;
    btnFinalizar.textContent = "Finalizar Pedido";
  }
}

btnFinalizar.addEventListener("click", finalizarPedido);

// Inicializa
renderizarCarrinho();