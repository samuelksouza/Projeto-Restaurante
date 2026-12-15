// Animações dinâmicas — progressão de leitura, revelação ao rolar e feedback.
// Funciona sem bibliotecas e respeita prefers-reduced-motion (via CSS).
(() => {
  const root = document.documentElement;
  root.classList.add("animacoes-ativas");

  // ---------- Barra de progresso de rolagem ----------
  const barra = document.createElement("div");
  barra.className = "progresso-scroll";
  barra.setAttribute("aria-hidden", "true");
  document.body.prepend(barra);

  const atualizarProgresso = () => {
    const altura = document.documentElement.scrollHeight - window.innerHeight;
    const progresso = altura > 0 ? Math.min(window.scrollY / altura, 1) : 0;
    barra.style.transform = `scaleX(${progresso})`;
  };

  window.addEventListener("scroll", atualizarProgresso, { passive: true });
  window.addEventListener("resize", atualizarProgresso);
  atualizarProgresso();

  // ---------- Revelação dos blocos ao entrar na tela ----------
  const seletores = [
    "#sobre",
    "#contato",
    "#localizacao",
    "#ConteinerFormContato",
    "#cardapio article",
    ".Cardapio article",
    ".Cardapio .categoria-titulo",
    ".cards-grid > article",
    ".cards-grid > div",
    ".galeria figure",
    ".equipe figure",
    ".timeline li",
    ".passos li",
    ".faq details",
    ".mapa-container",
    ".mapa-legenda",
    ".chamada",
    ".titulo-pedidos",
    ".carrinho",
    ".resumo-pedido",
    ".avaliacao > section",
  ].join(",");

  const alvos = Array.from(document.querySelectorAll(seletores));

  if (!("IntersectionObserver" in window)) {
    alvos.forEach((alvo) => alvo.classList.add("visivel"));
  } else {
    const observador = new IntersectionObserver(
      (entradas, observer) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("visivel");
          observer.unobserve(entrada.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    alvos.forEach((alvo, indice) => {
      alvo.classList.add("revelar");
      alvo.style.setProperty("--atraso", `${(indice % 4) * 70}ms`);
      observador.observe(alvo);
    });
  }

  // ---------- Pulso quando o retorno do contato muda ----------
  const retorno = document.getElementById("retornoContato");
  if (retorno) {
    new MutationObserver(() => {
      if (!retorno.textContent.trim()) return;
      retorno.classList.remove("feedback-pulso");
      void retorno.offsetWidth; // força reiniciar a animação
      retorno.classList.add("feedback-pulso");
    }).observe(retorno, { childList: true, characterData: true, subtree: true });
  }
})();
