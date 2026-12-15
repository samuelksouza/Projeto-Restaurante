// Configuração compartilhada da API.
// O Live Server do VS Code serve apenas arquivos estáticos (porta 5501),
// então as páginas precisam chamar o Express em uma porta dedicada.
const API_BASE = window.API_BASE_URL || "http://localhost:3100";

async function apiFetch(caminho, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(`${API_BASE}${caminho}`, opcoes);
  } catch {
    throw new Error("Não foi possível conectar à API. Execute npm start (porta 3100).");
  }

  const texto = await resposta.text();
  let dados = null;

  if (texto) {
    try {
      dados = JSON.parse(texto);
    } catch {
      // Live Server / Live Preview respondem com HTML (404) quando a API não está no ar.
      throw new Error("A API não retornou JSON. Confira se o servidor está rodando na porta 3100.");
    }
  }

  if (!resposta.ok) {
    throw new Error(dados?.erro || `Erro HTTP ${resposta.status}`);
  }

  return dados;
}
