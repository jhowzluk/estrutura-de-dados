class Node {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

function contarNosRecursivo(no) {
    if (no === null) return 0;
    return 1 + contarNosRecursivo(no.proximo);
}

const n1 = new Node(10);
const n2 = new Node(20);
const n3 = new Node(30);
const n4 = new Node(40);
n1.proximo = n2;
n2.proximo = n3;
n3.proximo = n4;

console.log(`A quantidade de nós na lista é: ${contarNosRecursivo(n1)}`);
console.log("Complexidade de tempo: O(n)");
console.log("Complexidade de espaço: O(n) (devido à pilha de chamadas da recursão)");
