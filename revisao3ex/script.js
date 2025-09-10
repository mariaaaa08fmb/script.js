// ---------------------
// Funções
function saudacao() {
    console.log("Olá! Bem-vindo!");
}

function dizerOla(nome) {
    console.log("Olá, " + nome + "!");
}

let mostrarMensagem = function() {
    console.log("Esta é uma função anônima!");
}

const multiplicar = (a, b) => a * b;

// ---------------------
// Manipulação do DOM

function trocarTexto() {
    document.getElementById("mensagem").innerText = "Texto alterado com JS!";
}

function mudarFundo() {
    document.body.style.backgroundColor = "blue";
}

function adicionarItem() {
    let novoItem = document.createElement("li");
    novoItem.innerText = "Novo item";
    document.getElementById("lista").appendChild(novoItem);
}

function removerParagrafo() {
    let p = document.getElementById("apagar");
    if (p) p.remove();
}

function personalizar() {
    let titulo = document.getElementById("titulo");
    let mensagem = document.getElementById("mensagem");
    mensagem.style.color = "blue";
    mensagem.style.fontSize = "20px";
    titulo.style.color = "green";
    titulo.style.fontSize = "35px";
}

// ---------------------
// Eventos do DOM

// Botão clique
let botao = document.getElementById("botao");
botao.addEventListener("click", function() {
    alert("Você clicou no botão!");
});

// Digitação em tempo real
function mostrarNome() {
    let nome = document.getElementById("nome").value;
    document.getElementById("resposta").innerText = "Você digitou: " + nome;
}

// Mouseover / Mouseout na div caixa
function mudarCor() {
    let caixa = document.getElementById("caixa");
    caixa.style.backgroundColor = "blue";
    caixa.innerText = "passou o mouse";
}

function corOriginal() {
    let caixa = document.getElementById("caixa");
    caixa.style.backgroundColor = "red";
    caixa.innerText = "passe o mouse aqui";
}

// Alterando fonte aleatoriamente
function alterarFonte() {
    let tamanho = Math.floor(Math.random() * (40 - 10 + 1)) + 10;
    document.getElementById("textoFonte").style.fontSize = tamanho + "px";
}
