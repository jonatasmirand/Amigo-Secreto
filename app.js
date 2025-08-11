//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

const input = document.querySelector('#amigo');
const lista = document.querySelector('#listaAmigos');
const resultado = document.querySelector('#resultado');

let nomes = [];

function adicionarAmigo() {
    let valor = input.value;
    if (valor.trim() === '')
        return;

    valor = valor.charAt(0).toUpperCase() + valor.slice(1).toLowerCase();   
    nomes.push(valor);
    

    const item = document.createElement('li')
    item.textContent = valor;
    lista.appendChild(item);
    input.value = ''
}

function sortearAmigo() {
    if(nomes.length === 0){
        resultado.innerHTML = '<li>Adicione nomes para Sortear!<li>';
        return;
    }
    let indice = Math.floor(Math.random()* nomes.length);
    let nomeSorteado = nomes[indice];
    
    resultado.innerHTML = `<li>O nome sorteado foi ${nomeSorteado}<li>`
}

function reiniciar() {
    location.reload()
}


botao.addEventListener('click', adicionarAmigo);
sortear.addEventListener('click', sortearAmigo);