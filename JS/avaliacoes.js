// Avaliações - Pojos Hermanos
// Carrega e exibe avaliações, envia nova avaliação para o servidor

const listaAvaliacoes = document.querySelector(".lista-avaliacoes");
const formAvaliacao = document.querySelector(".nova-avaliacao form");

async function carregarAvaliacoes() {
  try {
    const avaliacoes = await apiFetch("/avaliacoes");
    renderizarAvaliacoes(avaliacoes);
  } catch (erro) {
    // GitHub Pages é estático (sem API): lê o JSON do próprio repositório.
    try {
      const resposta = await fetch("../data/avaliacoes.json");
      if (!resposta.ok) throw new Error("JSON indisponível");
      renderizarAvaliacoes(await resposta.json());
    } catch {
      listaAvaliacoes.textContent = `Erro ao carregar avaliações: ${erro.message}`;
    }
  }
}

function renderizarAvaliacoes(avaliacoes) {
  if (!avaliacoes || avaliacoes.length === 0) {
    listaAvaliacoes.innerHTML = "<p>Nenhuma avaliação ainda. Seja o primeiro a avaliar!</p>";
    return;
  }

  listaAvaliacoes.innerHTML = "";

  // Ordena por data (mais recentes primeiro)
  avaliacoes.sort((a, b) => new Date(b.data) - new Date(a.data));

  avaliacoes.forEach((avaliacao) => {
    const card = document.createElement("div");
    card.className = "card-avaliacao";
    card.innerHTML = `
      <div class="avaliacao-cabecalho">
        <strong>${escapeHtml(avaliacao.nome)}</strong>
        <span class="avaliacao-data">${formatarData(avaliacao.data)}</span>
      </div>
      <div class="avaliacao-estrelas">${"★".repeat(avaliacao.nota)}${"☆".repeat(5 - avaliacao.nota)}</div>
      <p class="avaliacao-comentario">${escapeHtml(avaliacao.comentario)}</p>
    `;
    listaAvaliacoes.appendChild(card);
  });
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function formatarData(dataISO) {
  const data = new Date(dataISO);
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function enviarAvaliacao(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const nota = parseInt(document.getElementById("nota").value);
  const comentario = document.getElementById("comentario").value.trim();

  if (!nome || !nota || !comentario) {
    alert("Preencha todos os campos!");
    return;
  }

  const btnEnviar = formAvaliacao.querySelector('button[type="submit"]');
  btnEnviar.disabled = true;
  btnEnviar.textContent = "Enviando...";

  try {
    await apiFetch("/avaliacoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, nota, comentario }),
    });

    alert("Avaliação enviada com sucesso!");
    formAvaliacao.reset();
    carregarAvaliacoes();
  } catch (erro) {
    const publicado = !["localhost", "127.0.0.1"].includes(location.hostname);
    alert(
      publicado
        ? "O envio de avaliações exige o servidor ativo. No site publicado você pode apenas visualizar as avaliações."
        : "Erro: " + erro.message
    );
  } finally {
    btnEnviar.disabled = false;
    btnEnviar.textContent = "Enviar Avaliação";
  }
}

formAvaliacao.addEventListener("submit", enviarAvaliacao);

// Inicializa
carregarAvaliacoes();