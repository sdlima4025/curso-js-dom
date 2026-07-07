/**
 * Escapa caracteres HTML para exibição segura de código.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  return str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Cria o link de navegação para um tópico.
 * @param {object} topico
 * @returns {HTMLAnchorElement}
 */
function criarLinkMenu(topico) {
  const link = document.createElement("a");
  link.href = "#" + topico.id;
  link.textContent = topico.titulo.split(". ")[0];
  return link;
}

/**
 * Gera o HTML de todos os exemplos de um tópico.
 * @param {Array} exemplos
 * @returns {string}
 */
function renderExemplos(exemplos) {
  return exemplos
    .map(ex => `
      <div class="exemplo-titulo">▸ ${ex.titulo}</div>
      <pre><code>${escapeHTML(ex.codigo)}</code></pre>
    `)
    .join("");
}

/**
 * Cria a seção completa de um tópico.
 * @param {object} topico
 * @returns {HTMLElement}
 */
function criarSecaoTopico(topico) {
  const section = document.createElement("section");
  section.id = topico.id;
  section.innerHTML = `
    <h2>${topico.titulo}</h2>
    <p class="explicacao">${topico.explicacao}</p>
    ${renderExemplos(topico.exemplos)}
  `;
  return section;
}

/**
 * Renderiza o menu de navegação na tela.
 * @param {HTMLElement} container
 * @param {Array} lista
 */
function renderMenu(container, lista) {
  lista.forEach(topico => {
    container.appendChild(criarLinkMenu(topico));
  });
}

/**
 * Renderiza todas as seções de conteúdo na tela.
 * @param {HTMLElement} container
 * @param {Array} lista
 */
function renderConteudo(container, lista) {
  lista.forEach(topico => {
    container.appendChild(criarSecaoTopico(topico));
  });
}
