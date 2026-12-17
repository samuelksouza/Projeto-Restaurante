// Configuração da API do Pojos Hermanos.
// - Local (localhost): usa o Express na porta 3100.
// - Publicado: usa o mesmo domínio do frontend.
window.API_BASE_URL =
  window.API_BASE_URL ||
  (location.hostname === "localhost" || location.hostname === "127.0.0.1"
    ? "http://localhost:3100"
    : location.origin);
