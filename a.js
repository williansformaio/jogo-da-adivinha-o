// Declaração de variáveis
const home = document.getElementById("home");
const comecar = document.getElementById("comecar");
const atividade = document.getElementById("atividade");
const chute = document.getElementById("chute");
const chutar = document.getElementById("chutar");
const resultado = document.getElementById("resultado");
const res = document.getElementById("res");
const mensagem = document.getElementById("mensagem");
const dicas = document.getElementById("dicas");
const fim = document.getElementById("fim");
const resultadoFinal = document.getElementById("resultadoFinal");


let contador = 0;

// Inicia o jogo
comecar.addEventListener("click", () => {

    home.style.display = "none";
    atividade.style.display = "block";

});


function gerarNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
let sorteio = gerarNumeroAleatorio(1, 100);

chutar.addEventListener("click", () => {
    if (contador >= 10) {
        atividade.style.display = "none";
        fim.style.display = "block";
        h2.textContent='QUE PENA!'
        resultadoFinal.textContent =
            `Você perdeu! O número secreto era ${sorteio}.`;

        return;
    }

    resultado.style.display = "block";

    const valorChute = Number(chute.value);

    
    if (chute.value === "") {

        alert("Digite um número.");
        return;

    }

    const p = document.createElement("p");

    
    if (valorChute < 1 || valorChute > 100) {
        p.textContent = "Número inválido! Digite um número entre 1 e 100.";
        resultado.appendChild(p);
        return;

    }

    
    contador++;

    if (valorChute < sorteio) {

        p.textContent =
            `Tentativa ${contador}: Você chutou ${valorChute}. O número secreto é MAIOR.`;

        resultado.appendChild(p);

    } else if (valorChute > sorteio) {

        p.textContent =
            `Tentativa ${contador}: Você chutou ${valorChute}. O número secreto é MENOR.`;

        resultado.appendChild(p);

    } else {

        atividade.style.display = "none";
        fim.style.display = "block";
        h2.textContent='EBAAAA'
        resultadoFinal.textContent =
            `Parabéns! Você acertou o número ${sorteio} em ${contador} tentativa(s).`;

    }

    // Limpa o input
    chute.value = "";

});