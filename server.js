// Servidor do Restaurante Pojos Hermanos — API Completa
// O orquestrador (services/orchestrator.js) centraliza as regras de negócio.
// Este arquivo define as rotas HTTP e delega para o orquestrador.

const express = require("express");
const path = require("node:path");
const orchestrator = require("./services/orchestrator");

const app = express();
// Porta dedicada à API (evita conflito com o Live Server do VS Code, que usa 5501).
const PORT = Number(process.env.PORT) || 3100;
const HOST = process.env.HOST || "0.0.0.0";

// Middleware
app.use(express.json());

// CORS: permite que as páginas abertas via Live Server (5501) ou Live Preview
// (3000) consumam a API sem precisar servir o HTML pelo Express.
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Serve arquivos estáticos
for (const pasta of ["PAGES", "CSS", "JS", "IMAGES"]) {
  app.use("/" + pasta, express.static(path.join(__dirname, pasta)));
}

// ============================================
// ROTAS DA API (delegadas ao orquestrador)
// ============================================

// GET /menu - Retorna cardápio
app.get("/menu", (req, res) => {
  res.json(orchestrator.obterMenu());
});

// POST /pedidos - Cria novo pedido
app.post("/pedidos", (req, res) => {
  const resultado = orchestrator.criarPedido(req.body ?? {});
  if (!resultado.ok) {
    return res.status(resultado.status).json({ erro: resultado.erro });
  }
  return res.status(resultado.status).json(resultado.data);
});

// GET /avaliacoes - Lista avaliações
app.get("/avaliacoes", (req, res) => {
  res.json(orchestrator.listarAvaliacoes());
});

// POST /avaliacoes - Cria nova avaliação
app.post("/avaliacoes", (req, res) => {
  const resultado = orchestrator.criarAvaliacao(req.body ?? {});
  if (!resultado.ok) {
    return res.status(resultado.status).json({ erro: resultado.erro });
  }
  return res.status(resultado.status).json(resultado.data);
});

// POST /contato - Formulário de contato
app.post("/contato", (req, res) => {
  const resultado = orchestrator.registrarContato(req.body ?? {});
  if (!resultado.ok) {
    return res.status(resultado.status).json({ erro: resultado.erro });
  }
  return res.status(resultado.status).json(resultado.data);
});

// ============================================
// SERVE index.html NA RAIZ
// ============================================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ============================================
// TRATAMENTO DE ERROS (JSON malformado, etc.)
// ============================================
app.use((err, req, res, next) => {
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ erro: "JSON inválido no corpo da requisição." });
  }
  console.error(err);
  res.status(500).json({ erro: "Erro interno do servidor." });
});

// ============================================
// INICIA SERVIDOR
// ============================================
app.listen(PORT, HOST, () => {
  console.log(`API iniciada em http://localhost:${PORT}`);
  console.log("Endpoints disponíveis:");
  console.log("  GET  /menu");
  console.log("  POST /pedidos");
  console.log("  GET  /avaliacoes");
  console.log("  POST /avaliacoes");
  console.log("  POST /contato");
  console.log("Páginas também disponíveis em http://localhost:" + PORT + "/PAGES/");
});
