class Node {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}

function buscarEmArvoreBST(no, valor) {
    if (no === null) return null;
    if (no.valor === valor) return no;
    if (valor < no.valor) return buscarEmArvoreBST(no.esquerda, valor);
    return buscarEmArvoreBST(no.direita, valor);
}

const bstRaiz = new Node(100);
bstRaiz.esquerda = new Node(50);
bstRaiz.direita = new Node(150);
bstRaiz.esquerda.esquerda = new Node(25);
bstRaiz.esquerda.direita = new Node(75);

const valorParaBuscar = 75;
const resultado = buscarEmArvoreBST(bstRaiz, valorParaBuscar);

if (resultado) {
    console.log(`Valor ${valorParaBuscar} encontrado na BST.`);
} else {
    console.log(`Valor ${valorParaBuscar} não encontrado.`);
}

console.log("Complexidade de tempo: O(h)");
console.log("Para árvore balanceada: O(log n)");
console.log("Para árvore não balanceada (pior caso): O(n)");
