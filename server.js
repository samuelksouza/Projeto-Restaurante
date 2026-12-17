// Servidor do Restaurante Pojos Hermanos — API Completa
// O orquestrador (services/orchestrator.js) centraliza as regras de negócio.
// Este arquivo define as rotas HTTP e delega para o orquestrador.

require("dotenv").config();

const express = require("express");
const path = require("node:path");
const bcrypt = require("bcryptjs");
const session = require("express-session");
const db = require("./db.js");
const orchestrator = require("./services/orchestrator");

const app = express();
// Porta dedicada à API (evita conflito com o Live Server do VS Code, que usa 5501).
const PORT = Number(process.env.PORT) || 3100;
const HOST = process.env.HOST || "0.0.0.0";
// Em produção (Render), o front fica em outro domínio — cookies precisam de SameSite=None + Secure.
const PRODUCAO = process.env.NODE_ENV === "production" || Boolean(process.env.RENDER);

// O Render termina o TLS no proxy; necessário para cookies Secure funcionarem.
app.set("trust proxy", 1);

// Middleware
app.use(express.json());

// Sessões de usuário (necessárias para o login)
app.use(
  session({
    secret: process.env.SESSION_SECRET || "pojos-hermanos-segredo-dev",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: PRODUCAO ? "none" : "lax",
      secure: PRODUCAO,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// CORS: permite que as páginas abertas via Live Server (5501) ou Live Preview
// (3000) consumam a API com cookies de sessão.
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }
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
// AUTENTICAÇÃO (MySQL Aiven + bcrypt + sessão)
// ============================================

// POST /cadastro - Cria novo usuário
app.post("/cadastro", async (req, res) => {
  try {
    const { nome, email, senha } = req.body ?? {};
    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: "Preencha todos os campos." });
    }

    const emailNormalizado = String(email).trim().toLowerCase();
    const [existentes] = await db.execute("SELECT id FROM tb_usuarios WHERE email = ?", [emailNormalizado]);
    if (existentes.length > 0) {
      return res.status(409).json({ erro: "E-mail já cadastrado." });
    }

    const senhaHash = await bcrypt.hash(String(senha), 10);
    await db.execute("INSERT INTO tb_usuarios (nome, email, senha) VALUES (?, ?, ?)", [
      String(nome).trim(),
      emailNormalizado,
      senhaHash,
    ]);

    return res.status(201).json({ mensagem: "Cadastro realizado com sucesso!" });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: "Erro ao cadastrar usuário." });
  }
});

// POST /login - Autentica usuário e cria sessão
app.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body ?? {};
    if (!email || !senha) {
      return res.status(400).json({ erro: "Preencha e-mail e senha." });
    }

    const [rows] = await db.execute("SELECT id, nome, email, senha FROM tb_usuarios WHERE email = ?", [
      String(email).trim().toLowerCase(),
    ]);
    if (rows.length === 0) {
      return res.status(401).json({ erro: "Usuário não encontrado." });
    }

    const usuario = rows[0];
    const senhaCorreta = await bcrypt.compare(String(senha), usuario.senha);
    if (!senhaCorreta) {
      return res.status(401).json({ erro: "Senha inválida." });
    }

    req.session.usuario = { id: usuario.id, nome: usuario.nome, email: usuario.email };
    return res.status(200).json({
      mensagem: "Login realizado com sucesso!",
      usuario: req.session.usuario,
    });
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: "Erro ao fazer login." });
  }
});

// GET /health - Health check para o Render
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// GET /session - Retorna o usuário logado (ou null)
app.get("/session", (req, res) => {
  res.json({ usuario: req.session.usuario ?? null });
});

// POST /logout - Encerra a sessão
app.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ mensagem: "Logout realizado." }));
});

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

app.get("/index.html", (req, res) => {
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
if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`API iniciada em http://localhost:${PORT}`);
    console.log("Endpoints disponíveis:");
    console.log("  POST /cadastro");
    console.log("  POST /login");
    console.log("  GET  /session");
    console.log("  POST /logout");
    console.log("  GET  /menu");
    console.log("  POST /pedidos");
    console.log("  GET  /avaliacoes");
    console.log("  POST /avaliacoes");
    console.log("  POST /contato");
    console.log("Páginas também disponíveis em http://localhost:" + PORT + "/PAGES/");
  });
}

module.exports = app;