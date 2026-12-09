/* =========================== 
1) PEGAR OS ELEMENTOS NO HTML
============================== */

// Onde os cards vão aparecer
const listaCardapio = document.querySelector("#listaCardapio");

// Campo de busca
const buscaCardapio = document.querySelector("#buscaCardapio");

/* =========================== 
2) CRIAR UMA VARIÁVEL PARA GUARDAR OS CURSOS
============================== */
let cardapio = []; // aqui vai ficar a lista carregada do JSON

/* =========================== 
3) FUNÇÃO PARA CARREGAR O JSON
============================== */
async function carregarCardapio(){
    // busca o arquivo cardapio.json (como se fosse uma mini API)
    const resposta = await fetch("../DATA/cardapio.json");

    // transforma o JSON em dados que o JS entende
    cardapio = await resposta.json();

    //depois de carregar, já renderiza na tela
    renderizarCardapio(cardapio);
}

/* =========================== 
4) FUNÇÃO PARA CRIAR OS CARDS NA TELA (DOM)
============================== */
function renderizarCardapio(lista){
    // limpa o conteúdo antes de desenhar de novo
    listaCardapio.innerHTML = ""

    // para cada curso da lista, cria um card
    lista.forEach((curso) => {
        // cria um elemento HTML <div>
        const card = document.createElement("div");
        
        //coloca uma classe (para o CSS estilizar)
        card.classList.add("card-cardapio");

        // coloca o conteúdo dentro do CARD de Curso
        card.innerHTML = `
        <a class="cardapio" href="../PAGES/detalhes-cardapio.html">
            <h3>${curso.titulo}</h3>
            <img src="${curso.img}">
            <p>${curso.descricao}</p>
            <p><strong>Duração:</strong>${curso["Duracão do pedido(em minutos)"]} min</p>
        </a>
        `
    

        //coloca o card dentro da lista de cursos]
        listaCardapio.appendChild(card);
    
    })
}
/* =========================== 
5) BUSCA: FILTRAR A LISTA QUANDO DIGITAR
============================== */
buscaCursos.addEventListener("input", function(){
    //pega o que a pessoa digitou no campo busca e guarda na variavel
    const texto = buscaCursos.value.toLowerCase(); 

    const filtrados = cardapio.filter((item)=>
    item.titulo.toLowerCase().includes(texto)
    );
    
    renderizarCardapio(filtrados);
})

/* =========================== 
6) CHAMA A FUNÇÃO PARA INICIAR TUDO
============================== */
carregarCardapio();