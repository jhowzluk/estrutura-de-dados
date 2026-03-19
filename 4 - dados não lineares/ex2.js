class Node {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
        this.altura = 1;
    }
}

class ArvoreAVL {
    constructor() {
        this.raiz = null;
    }

    obterAltura(no) {
        return no === null ? 0 : no.altura;
    }

    obterFatorBalanceamento(no) {
        return no === null ? 0 : this.obterAltura(no.esquerda) - this.obterAltura(no.direita);
    }

    rotacaoDireita(y) {
        const x = y.esquerda;
        const T2 = x.direita;
        x.direita = y;
        y.esquerda = T2;
        y.altura = Math.max(this.obterAltura(y.esquerda), this.obterAltura(y.direita)) + 1;
        x.altura = Math.max(this.obterAltura(x.esquerda), this.obterAltura(x.direita)) + 1;
        return x;
    }

    rotacaoEsquerda(x) {
        const y = x.direita;
        const T2 = y.esquerda;
        y.esquerda = x;
        x.direita = T2;
        x.altura = Math.max(this.obterAltura(x.esquerda), this.obterAltura(x.direita)) + 1;
        y.altura = Math.max(this.obterAltura(y.esquerda), this.obterAltura(y.direita)) + 1;
        return y;
    }

    inserir(valor) {
        this.raiz = this.inserirNo(this.raiz, valor);
    }

    inserirNo(no, valor) {
        if (no === null) return new Node(valor);
        if (valor < no.valor) {
            no.esquerda = this.inserirNo(no.esquerda, valor);
        } else if (valor > no.valor) {
            no.direita = this.inserirNo(no.direita, valor);
        } else {
            return no;
        }

        no.altura = Math.max(this.obterAltura(no.esquerda), this.obterAltura(no.direita)) + 1;
        const balanceamento = this.obterFatorBalanceamento(no);

        if (balanceamento > 1 && valor < no.esquerda.valor) {
            return this.rotacaoDireita(no);
        }
        if (balanceamento < -1 && valor > no.direita.valor) {
            return this.rotacaoEsquerda(no);
        }
        if (balanceamento > 1 && valor > no.esquerda.valor) {
            no.esquerda = this.rotacaoEsquerda(no.esquerda);
            return this.rotacaoDireita(no);
        }
        if (balanceamento < -1 && valor < no.direita.valor) {
            no.direita = this.rotacaoDireita(no.direita);
            return this.rotacaoEsquerda(no);
        }

        return no;
    }

    emOrdem(no) {
        if (no !== null) {
            this.emOrdem(no.esquerda);
            console.log(no.valor);
            this.emOrdem(no.direita);
        }
    }
}

const avl = new ArvoreAVL();
[10, 20, 30, 40, 50, 25].forEach(v => avl.inserir(v));

console.log("--- Árvore AVL (In-Order) ---");
avl.emOrdem(avl.raiz);
