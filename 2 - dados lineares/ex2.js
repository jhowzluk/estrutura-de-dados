class Node {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class ListaSimplesmenteEncadeada {
    constructor() {
        this.cabeca = null;
        this.tamanho = 0;
    }

    inserirNoInicio(valor) {
        const novoNo = new Node(valor);
        novoNo.proximo = this.cabeca;
        this.cabeca = novoNo;
        this.tamanho++;
        console.log(`Inserido "${valor}" no Início da Lista.`);
    }

    inserirNoFinal(valor) {
        const novoNo = new Node(valor);
        if (this.cabeca === null) {
            this.cabeca = novoNo;
        } else {
            let atual = this.cabeca;
            while (atual.proximo !== null) {
                atual = atual.proximo;
            }
            atual.proximo = novoNo;
        }
        this.tamanho++;
        console.log(`Inserido "${valor}" no Final da Lista.`);
    }

    removerDePosicao(posicao) {
        if (posicao < 0 || posicao >= this.tamanho) {
            console.log(`Posição ${posicao} inválida!`);
            return null;
        }

        let atual = this.cabeca;
        let anterior = null;
        let indice = 0;

        if (posicao === 0) {
            this.cabeca = atual.proximo;
        } else {
            while (indice < posicao) {
                anterior = atual;
                atual = atual.proximo;
                indice++;
            }
            anterior.proximo = atual.proximo;
        }

        this.tamanho--;
        console.log(`Removido o elemento "${atual.valor}" da posição ${posicao}.`);
        return atual.valor;
    }

    buscarPorValor(valor) {
        let atual = this.cabeca;
        let indice = 0;

        while (atual !== null) {
            if (atual.valor === valor) {
                console.log(`Valor "${valor}" encontrado na posição ${indice}.`);
                return indice;
            }
            atual = atual.proximo;
            indice++;
        }

        console.log(`Valor "${valor}" não encontrado.`);
        return -1;
    }

    imprimir() {
        let atual = this.cabeca;
        let saida = "";
        while (atual !== null) {
            saida += `${atual.valor} -> `;
            atual = atual.proximo;
        }
        saida += "null";
        console.log("Lista Atual:", saida);
    }
}

console.log("--- Exercício 2: Lista Simplesmente Encadeada ---");
const lista = new ListaSimplesmenteEncadeada();

lista.inserirNoInicio(40);
lista.inserirNoInicio(30);
lista.inserirNoFinal(50);
lista.inserirNoFinal(60);
lista.imprimir();

lista.buscarPorValor(50);
lista.removerDePosicao(2);
lista.imprimir();
