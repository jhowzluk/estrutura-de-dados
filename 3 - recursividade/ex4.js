class Node {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

function somaListaRecursiva(no) {
    if (no === null) return 0;
    return no.valor + somaListaRecursiva(no.proximo);
}

const n1 = new Node(10);
const n2 = new Node(20);
const n3 = new Node(30);
n1.proximo = n2;
n2.proximo = n3;

console.log(`A soma dos elementos da lista é: ${somaListaRecursiva(n1)}`);
