const meuVetor = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

function buscarNumero(vetor, numero) {
    const indice = vetor.indexOf(numero);
    if (indice !== -1) {
        console.log(`Número ${numero} encontrado na posição ${indice}.`);
        return indice;
    } else {
        console.log(`Número ${numero} não encontrado.`);
        return -1;
    }
}

function removerPelaPosicao(vetor, posicao) {
    if (posicao >= 0 && posicao < vetor.length) {
        const itemRemovido = vetor.splice(posicao, 1);
        console.log(`Item "${itemRemovido}" removido com sucesso da posição ${posicao}.`);
        return vetor;
    } else {
        console.log(`Posição ${posicao} inválida!`);
        return vetor;
    }
}

console.log("--- Exercício 1: Vetores ---");
console.log("Vetor Inicial:", meuVetor);

buscarNumero(meuVetor, 50);
buscarNumero(meuVetor, 150);

removerPelaPosicao(meuVetor, 2);
console.log("Vetor após remoção da posição 2:", meuVetor);
