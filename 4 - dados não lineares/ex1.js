class Node {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}

class ArvoreBinariaBusca {
    constructor() {
        this.raiz = null;
    }

    inserir(valor) {
        const novoNo = new Node(valor);
        if (this.raiz === null) {
            this.raiz = novoNo;
        } else {
            this.inserirNo(this.raiz, novoNo);
        }
    }

    inserirNo(no, novoNo) {
        if (novoNo.valor < no.valor) {
            if (no.esquerda === null) no.esquerda = novoNo;
            else this.inserirNo(no.esquerda, novoNo);
        } else {
            if (no.direita === null) no.direita = novoNo;
            else this.inserirNo(no.direita, novoNo);
        }
    }

    buscar(no, valor) {
        if (no === null) return null;
        if (valor < no.valor) return this.buscar(no.esquerda, valor);
        if (valor > no.valor) return this.buscar(no.direita, valor);
        return no;
    }

    remover(valor) {
        this.raiz = this.removerNo(this.raiz, valor);
    }

    removerNo(no, valor) {
        if (no === null) return null;
        if (valor < no.valor) {
            no.esquerda = this.removerNo(no.esquerda, valor);
            return no;
        } else if (valor > no.valor) {
            no.direita = this.removerNo(no.direita, valor);
            return no;
        } else {
            if (no.esquerda === null && no.direita === null) {
                no = null;
                return no;
            }
            if (no.esquerda === null) return no.direita;
            if (no.direita === null) return no.esquerda;
            const aux = this.encontrarMinimo(no.direita);
            no.valor = aux.valor;
            no.direita = this.removerNo(no.direita, aux.valor);
            return no;
        }
    }

    encontrarMinimo(no) {
        while (no.esquerda !== null) no = no.esquerda;
        return no;
    }

    inOrder(no) {
        if (no !== null) {
            this.inOrder(no.esquerda);
            console.log(no.valor);
            this.inOrder(no.direita);
        }
    }

    preOrder(no) {
        if (no !== null) {
            console.log(no.valor);
            this.preOrder(no.esquerda);
            this.preOrder(no.direita);
        }
    }

    postOrder(no) {
        if (no !== null) {
            this.postOrder(no.esquerda);
            this.postOrder(no.direita);
            console.log(no.valor);
        }
    }
}

const bst = new ArvoreBinariaBusca();
[50, 30, 20, 40, 70, 60, 80].forEach(v => bst.inserir(v));

console.log("--- Percurso In-Order ---");
bst.inOrder(bst.raiz);

console.log("--- Removendo o 30 ---");
bst.remover(30);
bst.inOrder(bst.raiz);

console.log("--- Buscando o 40 ---");
console.log(bst.buscar(bst.raiz, 40) ? "Encontrado" : "Não encontrado");
