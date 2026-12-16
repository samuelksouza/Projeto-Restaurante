// Configuração da API do Pojos Hermanos.
// - Local (localhost): usa o Express na porta 3100.
// - Publicado (GitHub Pages): usa o backend deployado no Render (HTTPS).
// Substitua "SEU-SERVICO" pela URL real do serviço após o deploy.
window.API_BASE_URL =
  window.API_BASE_URL ||
  (location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "http://localhost:3100"
    : "https://SEU-SERVICO.onrender.com");
