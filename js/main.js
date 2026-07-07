/**
 * Inicializa a aplicação: busca os elementos do DOM
 * e chama as funções de renderização.
 */
function init() {
  const menuEl = document.getElementById("menu");
  const conteudoEl = document.getElementById("conteudo");

  if (!menuEl || !conteudoEl) {
    console.error("Elementos #menu ou #conteudo não encontrados.");
    return;
  }

  renderMenu(menuEl, topicos);
  renderConteudo(conteudoEl, topicos);
}

document.addEventListener("DOMContentLoaded", init);
