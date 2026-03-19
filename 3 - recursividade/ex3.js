class Node {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}

function percursoInOrder(no) {
    if (no === null) return;
    percursoInOrder(no.esquerda);
    console.log(no.valor);
    percursoInOrder(no.direita);
}

function percursoPreOrder(no) {
    if (no === null) return;
    console.log(no.valor);
    percursoPreOrder(no.esquerda);
    percursoPreOrder(no.direita);
}

function percursoPostOrder(no) {
    if (no === null) return;
    percursoPostOrder(no.esquerda);
    percursoPostOrder(no.direita);
    console.log(no.valor);
}

const raiz = new Node(10);
raiz.esquerda = new Node(5);
raiz.direita = new Node(15);
raiz.esquerda.esquerda = new Node(3);
raiz.esquerda.direita = new Node(7);

console.log("Percurso In-Order (Esquerda, Raiz, Direita):");
percursoInOrder(raiz);

console.log("\nPercurso Pre-Order (Raiz, Esquerda, Direita):");
percursoPreOrder(raiz);

console.log("\nPercurso Post-Order (Esquerda, Direita, Raiz):");
percursoPostOrder(raiz);
