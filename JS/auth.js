// Autenticação (cadastro/login) - Pojos Hermanos
// Envia os formulários para a API (porta 3100) e mantém a sessão via cookies.

const API_URL = window.API_BASE_URL || "http://localhost:3100";

const formCadastro = document.getElementById("formCadastro");
if (formCadastro) {
  formCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nomeCadastro").value.trim();
    const email = document.getElementById("emailCadastro").value.trim();
    const senha = document.getElementById("senhaCadastro").value;
    const confirmarSenha = document.getElementById("confirmarSenhaCadastro").value;
    const mensagem = document.getElementById("mensagemCadastro");

    const avisar = (texto) => {
      if (mensagem) mensagem.textContent = texto;
    };

    avisar("");

    if (!nome || !email || !senha || !confirmarSenha) {
      avisar("Preencha todos os campos.");
      return;
    }
    if (senha !== confirmarSenha) {
      avisar("As senhas não são iguais.");
      return;
    }

    try {
      const resposta = await fetch(`${API_URL}/cadastro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ nome, email, senha }),
      });
      const dados = await resposta.json();
      avisar(dados.mensagem || dados.erro || "Resposta inesperada do servidor.");
      if (resposta.ok) formCadastro.reset();
    } catch (erro) {
      console.error(erro);
      avisar("Erro ao conectar com o servidor!");
    }
  });
}

const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("emailLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value;
    const mensagem = document.getElementById("mensagemLogin");

    const avisar = (texto) => {
      if (mensagem) mensagem.textContent = texto;
    };

    avisar("");

    if (!email || !senha) {
      avisar("Preencha e-mail e senha.");
      return;
    }

    try {
      const resposta = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, senha }),
      });
      const dados = await resposta.json();
      avisar(dados.mensagem || dados.erro || "Resposta inesperada do servidor.");

      if (resposta.ok) {
        window.location.href = "cardapio.html";
      }
    } catch (erro) {
      console.error(erro);
      avisar("Erro ao conectar com o servidor!");
    }
  });
}