// Orquestrador do Restaurante Pojos Hermanos
// Centraliza regras de negócio e coordena operações entre recursos (menu, pedidos, avaliações, contato).

const path = require("node:path");
const fs = require("node:fs");

const DATA_DIR = path.join(__dirname, "..", "data");

function garantirDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function lerJSON(nomeArquivo, fallback = []) {
  garantirDataDir();
  const caminho = path.join(DATA_DIR, nomeArquivo);
  if (!fs.existsSync(caminho)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(caminho, "utf8"));
  } catch {
    return fallback;
  }
}

function escreverJSON(nomeArquivo, dados) {
  garantirDataDir();
  const caminho = path.join(DATA_DIR, nomeArquivo);
  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2), "utf8");
}

function obterMenu() {
  return lerJSON("menu.json", []);
}

function criarPedido({ itens }) {
  if (!Array.isArray(itens) || itens.length === 0) {
    return { ok: false, status: 400, erro: "Pedido deve conter ao menos um item." };
  }

  for (const item of itens) {
    if (!item.id || !item.nome || typeof item.preco !== "number" || typeof item.quantidade !== "number" || item.quantidade < 1) {
      return { ok: false, status: 400, erro: "Item inválido no pedido." };
    }
  }

  const pedidos = lerJSON("pedidos.json", []);
  const total = Number(itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0).toFixed(2));

  const novoPedido = {
    id: Date.now().toString(),
    data: new Date().toISOString(),
    itens,
    total,
    status: "recebido",
  };

  pedidos.push(novoPedido);
  escreverJSON("pedidos.json", pedidos);

  return { ok: true, status: 201, data: { pedidoId: novoPedido.id, total, mensagem: "Pedido recebido com sucesso!" } };
}

function listarAvaliacoes() {
  return lerJSON("avaliacoes.json", []);
}

function criarAvaliacao({ nome, nota, comentario }) {
  if (!nome || typeof nome !== "string" || nome.trim() === "") {
    return { ok: false, status: 400, erro: "Nome é obrigatório." };
  }
  if (!Number.isInteger(nota) || nota < 1 || nota > 5) {
    return { ok: false, status: 400, erro: "Nota deve ser um número inteiro entre 1 e 5." };
  }
  if (!comentario || typeof comentario !== "string" || comentario.trim() === "") {
    return { ok: false, status: 400, erro: "Comentário é obrigatório." };
  }

  const avaliacoes = lerJSON("avaliacoes.json", []);
  const novaAvaliacao = {
    id: Date.now().toString(),
    data: new Date().toISOString(),
    nome: nome.trim(),
    nota,
    comentario: comentario.trim(),
  };

  avaliacoes.push(novaAvaliacao);
  escreverJSON("avaliacoes.json", avaliacoes);

  return { ok: true, status: 201, data: { mensagem: "Avaliação enviada com sucesso!", avaliacao: novaAvaliacao } };
}

function registrarContato({ nome, email, mensagem }) {
  const campos = [nome, email, mensagem];
  const preenchidos = campos.every((campo) => typeof campo === "string" && campo.trim() !== "");
  if (!preenchidos) {
    return { ok: false, status: 400, erro: "Preencha todos os campos." };
  }

  const contatos = lerJSON("contatos.json", []);
  contatos.push({
    nome: nome.trim(),
    email: email.trim(),
    mensagem: mensagem.trim(),
    data: new Date().toISOString(),
  });
  escreverJSON("contatos.json", contatos);

  return { ok: true, status: 200, data: { aviso: "Mensagem recebida! Entraremos em contato em breve." } };
}

module.exports = {
  obterMenu,
  criarPedido,
  listarAvaliacoes,
  criarAvaliacao,
  registrarContato,
};
