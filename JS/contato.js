// Contato do Restaurante Pojos Hermanos — Missão 10B (Cliente-Servidor e APIs)
// Envia os dados do formulário para o Express (POST /contato),
// mostra a resposta do servidor em #retornoContato e só limpa
// os campos quando o servidor aceita (resposta.ok).

const form = document.getElementById("FormContato");
const retorno = document.getElementById("retornoContato");

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  // Lê os campos do formulário e monta o objeto a enviar.
  const dados = {
    nome: document.getElementById("NomeContato").value.trim(),
    email: document.getElementById("EmailContato").value.trim(),
    mensagem: document.getElementById("MensagemContato").value.trim(),
  };

  if (Object.values(dados).some((valor) => valor === "")) {
    retorno.textContent = "Preencha todos os campos.";
    return;
  }

  let resultado;
  try {
    resultado = await apiFetch("/contato", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
  } catch (erro) {
    retorno.textContent = erro.message;
    return;
  }

  if (!resultado?.aviso) {
    retorno.textContent = "O servidor retornou uma resposta inesperada.";
    return;
  }

  retorno.textContent = resultado.aviso;
  form.reset(); // Limpa os campos só depois da confirmação.
});
