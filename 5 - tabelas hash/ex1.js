function hashSimplesInteiro(chave, tamanho = 10) {
    return chave % tamanho;
}

function hashString(chave, tamanho = 10) {
    let soma = 0;
    for (let i = 0; i < chave.length; i++) {
        soma += chave.charCodeAt(i);
    }
    return soma % tamanho;
}

console.log("Índice (Inteiro 123):", hashSimplesInteiro(123));
console.log("Índice (String 'EAD'):", hashString('EAD'));
