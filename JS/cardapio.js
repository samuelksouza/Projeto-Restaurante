// Cardápio - Pojos Hermanos
// Adiciona itens ao carrinho (localStorage) e redireciona para pedido.html

const botoesComprar = document.querySelectorAll(".btn-comprar");

botoesComprar.forEach((botao) => {
  botao.addEventListener("click", () => {
    const id = botao.dataset.id;
    const nome = botao.dataset.nome;
    const preco = parseFloat(botao.dataset.preco);

    // Recupera carrinho existente
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Verifica se item já existe no carrinho
    const itemExistente = carrinho.find((item) => item.id === id);
    if (itemExistente) {
      itemExistente.quantidade += 1;
    } else {
      carrinho.push({ id, nome, preco, quantidade: 1 });
    }

    // Salva carrinho atualizado
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // Feedback visual
    const textoOriginal = botao.textContent;
    botao.textContent = "Adicionado!";
    botao.style.backgroundColor = "#28a745";

    setTimeout(() => {
      botao.textContent = textoOriginal;
      botao.style.backgroundColor = "";
    }, 1500);
  });
});