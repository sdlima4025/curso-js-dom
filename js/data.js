const topicos = [
  {
    id: "console",
    titulo: "1. JS no browser: script e console",
    explicacao: "O JavaScript pode ser inserido em uma página HTML através da tag &lt;script&gt;, e o console do navegador (F12) serve para testar código e exibir mensagens de depuração (debug).",
    exemplos: [
      {
        titulo: "Exibindo mensagem no console",
        codigo: `console.log("Olá, mundo!");
console.warn("Isso é um aviso");
console.error("Isso é um erro");`
      },
      {
        titulo: "Script dentro do HTML",
        codigo: `<script>
  alert("Página carregada!");
</script>`
      }
    ]
  },
  {
    id: "tipos",
    titulo: "2. Tipos de Dados - const | let",
    explicacao: "O <code>let</code> declara variáveis que podem ser reatribuídas. O <code>const</code> declara variáveis que não podem ser reatribuídas (constantes). Evite usar <code>var</code>.",
    exemplos: [
      {
        titulo: "Usando let",
        codigo: `let idade = 25;
idade = 26; // pode mudar
console.log(idade);`
      },
      {
        titulo: "Usando const",
        codigo: `const nome = "Sérgio";
// nome = "Outro"; // ERRO! const não pode ser reatribuído
console.log(nome);`
      }
    ]
  },
  {
    id: "template",
    titulo: "3. Template String",
    explicacao: "Permite criar strings usando crases (`) e inserir variáveis diretamente dentro do texto usando <code>${variavel}</code>, sem precisar concatenar com +.",
    exemplos: [
      {
        titulo: "Interpolando variáveis",
        codigo: `const nome = "Sérgio";
const idade = 40;
const frase = \`Meu nome é \${nome} e tenho \${idade} anos.\`;
console.log(frase);`
      },
      {
        titulo: "Quebra de linha automática",
        codigo: `const texto = \`Linha 1
Linha 2
Linha 3\`;
console.log(texto);`
      }
    ]
  },
  {
    id: "strings",
    titulo: "4. Métodos de String",
    explicacao: "Strings possuem vários métodos prontos para manipulação de texto, como transformar em maiúsculas, cortar pedaços, substituir textos, entre outros.",
    exemplos: [
      {
        titulo: "toUpperCase, trim e includes",
        codigo: `const texto = "  Olá Mundo  ";
console.log(texto.toUpperCase()); // "  OLÁ MUNDO  "
console.log(texto.trim());        // "Olá Mundo"
console.log(texto.includes("Mundo")); // true`
      },
      {
        titulo: "slice e replace",
        codigo: `const frase = "JavaScript é incrível";
console.log(frase.slice(0, 10));      // "JavaScript"
console.log(frase.replace("incrível", "poderoso"));`
      }
    ]
  },
  {
    id: "numeros",
    titulo: "5. Números, Math e conversões de tipo",
    explicacao: "O objeto <code>Math</code> oferece funções matemáticas prontas. Também é possível converter strings em números com <code>Number()</code>, <code>parseInt()</code> ou <code>parseFloat()</code>.",
    exemplos: [
      {
        titulo: "Usando Math",
        codigo: `console.log(Math.round(4.7));   // 5
console.log(Math.max(3, 8, 1)); // 8
console.log(Math.random());     // número aleatório entre 0 e 1`
      },
      {
        titulo: "Convertendo tipos",
        codigo: `const texto = "42";
const numero = Number(texto);
console.log(numero + 8); // 50

console.log(parseInt("10px")); // 10`
      }
    ]
  },
  {
    id: "arrays1",
    titulo: "6. Arrays I: iteração e busca",
    explicacao: "Arrays são listas de valores. Podemos percorrê-los com <code>for</code> ou <code>forEach</code>, e buscar elementos com <code>find</code> ou <code>indexOf</code>.",
    exemplos: [
      {
        titulo: "forEach",
        codigo: `const frutas = ["maçã", "banana", "uva"];
frutas.forEach(fruta => console.log(fruta));`
      },
      {
        titulo: "find",
        codigo: `const numeros = [1, 5, 10, 20];
const maiorQue8 = numeros.find(n => n > 8);
console.log(maiorQue8); // 10`
      }
    ]
  },
  {
    id: "arrays2",
    titulo: "7. Arrays II: map e filter",
    explicacao: "<code>map()</code> cria um novo array transformando cada item. <code>filter()</code> cria um novo array apenas com os itens que passam por uma condição.",
    exemplos: [
      {
        titulo: "map",
        codigo: `const numeros = [1, 2, 3, 4];
const dobrados = numeros.map(n => n * 2);
console.log(dobrados); // [2, 4, 6, 8]`
      },
      {
        titulo: "filter",
        codigo: `const idades = [15, 22, 17, 30];
const maioresDeIdade = idades.filter(i => i >= 18);
console.log(maioresDeIdade); // [22, 30]`
      }
    ]
  },
  {
    id: "dom",
    titulo: "8. O que é o DOM e como selecionar elementos",
    explicacao: "DOM (Document Object Model) é a representação da página HTML em forma de objetos que o JS pode manipular. Usamos métodos como <code>querySelector</code> para selecionar elementos.",
    exemplos: [
      {
        titulo: "querySelector",
        codigo: `<h1 id="titulo">Olá!</h1>
<script>
  const titulo = document.querySelector("#titulo");
  console.log(titulo);
</script>`
      },
      {
        titulo: "querySelectorAll",
        codigo: `const paragrafos = document.querySelectorAll("p");
paragrafos.forEach(p => console.log(p.textContent));`
      }
    ]
  },
  {
    id: "ler-modificar",
    titulo: "9. Ler e modificar conteúdo e atributos",
    explicacao: "Podemos ler e alterar o conteúdo de um elemento com <code>textContent</code> ou <code>innerHTML</code>, e alterar atributos com <code>setAttribute</code> ou acessando diretamente.",
    exemplos: [
      {
        titulo: "Alterando texto",
        codigo: `const titulo = document.querySelector("#titulo");
titulo.textContent = "Novo título!";`
      },
      {
        titulo: "Alterando atributo",
        codigo: `const img = document.querySelector("img");
img.setAttribute("src", "nova-imagem.jpg");
img.alt = "Descrição da imagem";`
      }
    ]
  },
  {
    id: "classlist",
    titulo: "10. classList: controlando aparência via JS",
    explicacao: "O <code>classList</code> permite adicionar, remover ou alternar classes CSS de um elemento, mudando sua aparência dinamicamente.",
    exemplos: [
      {
        titulo: "add e remove",
        codigo: `const box = document.querySelector(".box");
box.classList.add("ativo");
box.classList.remove("oculto");`
      },
      {
        titulo: "toggle (alternar)",
        codigo: `const menu = document.querySelector(".menu");
menu.classList.toggle("aberto"); // liga/desliga a classe`
      }
    ]
  },
  {
    id: "criar-elementos",
    titulo: "11. Criar, inserir e remover elementos",
    explicacao: "Podemos criar elementos com <code>createElement</code>, inserir com <code>appendChild</code> ou <code>append</code>, e remover com <code>remove()</code>.",
    exemplos: [
      {
        titulo: "Criando e inserindo",
        codigo: `const li = document.createElement("li");
li.textContent = "Novo item";
document.querySelector("ul").appendChild(li);`
      },
      {
        titulo: "Removendo",
        codigo: `const item = document.querySelector("li");
item.remove();`
      }
    ]
  },
  {
    id: "callback",
    titulo: "12. O que é Callback?",
    explicacao: "Callback é uma função passada como argumento para outra função, que será executada em um momento específico (ex: depois de um clique, ou depois de um tempo).",
    exemplos: [
      {
        titulo: "Callback simples",
        codigo: `function saudacao(nome, callback) {
  console.log("Olá " + nome);
  callback();
}

saudacao("Sérgio", () => console.log("Callback executado!"));`
      },
      {
        titulo: "setTimeout usando callback",
        codigo: `setTimeout(() => {
  console.log("Executado após 2 segundos");
}, 2000);`
      }
    ]
  },
  {
    id: "eventos1",
    titulo: "13. Eventos I: addEventListener, click e event object",
    explicacao: "<code>addEventListener</code> permite ouvir eventos como cliques. O objeto <code>event</code> traz informações sobre o evento disparado.",
    exemplos: [
      {
        titulo: "Evento de clique",
        codigo: `const botao = document.querySelector("#btn");
botao.addEventListener("click", () => {
  alert("Botão clicado!");
});`
      },
      {
        titulo: "Usando o event object",
        codigo: `botao.addEventListener("click", (event) => {
  console.log(event.target); // elemento clicado
});`
      }
    ]
  },
  {
    id: "eventos2",
    titulo: "14. Eventos II: input, keydown",
    explicacao: "O evento <code>input</code> dispara sempre que o valor de um campo muda. O <code>keydown</code> dispara quando uma tecla é pressionada.",
    exemplos: [
      {
        titulo: "Evento input",
        codigo: `const campo = document.querySelector("#nome");
campo.addEventListener("input", (e) => {
  console.log("Digitando:", e.target.value);
});`
      },
      {
        titulo: "Evento keydown",
        codigo: `document.addEventListener("keydown", (e) => {
  console.log("Tecla pressionada:", e.key);
});`
      }
    ]
  },
  {
    id: "formularios",
    titulo: "15. Formulários: capturar, validar e dar feedback",
    explicacao: "Podemos capturar o envio de um formulário com o evento <code>submit</code>, validar os campos e exibir mensagens de feedback ao usuário.",
    exemplos: [
      {
        titulo: "Capturando envio",
        codigo: `const form = document.querySelector("#meuForm");
form.addEventListener("submit", (e) => {
  e.preventDefault(); // evita recarregar a página
  console.log("Formulário enviado!");
});`
      },
      {
        titulo: "Validando campo",
        codigo: `const email = document.querySelector("#email");
if (!email.value.includes("@")) {
  alert("E-mail inválido!");
} else {
  alert("E-mail válido!");
}`
      }
    ]
  },
  {
    id: "planejamento",
    titulo: "16. Projeto: planejamento e arquitetura",
    explicacao: "Antes de codar, é importante planejar: definir a estrutura HTML, quais funcionalidades o JS terá, e como os arquivos serão organizados (HTML, CSS, JS separados).",
    exemplos: [
      {
        titulo: "Estrutura de arquivos",
        codigo: `📁 projeto/
 ├── index.html
 ├── style.css
 └── script.js`
      },
      {
        titulo: "Planejando funções",
        codigo: `// Lista de funções que o projeto vai precisar:
// - adicionarTarefa()
// - removerTarefa()
// - marcarComoConcluida()`
      }
    ]
  },
  {
    id: "execucao",
    titulo: "17. Projeto: Execução e revisão",
    explicacao: "É a fase de codar o que foi planejado, testar cada funcionalidade e revisar o código buscando melhorias, bugs e organização.",
    exemplos: [
      {
        titulo: "Exemplo de função de tarefa",
        codigo: `function adicionarTarefa(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  document.querySelector("#lista").appendChild(li);
}

adicionarTarefa("Estudar JavaScript");`
      },
      {
        titulo: "Revisão com console.log",
        codigo: `// Use console.log para verificar se os valores estão certos
function testar() {
  console.log("Função testar() executada com sucesso!");
}
testar();`
      }
    ]
  }
];
