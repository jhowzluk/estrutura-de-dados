class Node {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
        this.anterior = null;
    }
}

class ListaDuplamenteEncadeada {
    constructor() {
        this.cabeca = null;
        this.cauda = null;
        this.tamanho = 0;
    }

    inserirNoInicio(valor) {
        const novoNo = new Node(valor);
        if (this.cabeca === null) {
            this.cabeca = novoNo;
            this.cauda = novoNo;
        } else {
            novoNo.proximo = this.cabeca;
            this.cabeca.anterior = novoNo;
            this.cabeca = novoNo;
        }
        this.tamanho++;
        console.log(`Inserido "${valor}" no Início da Lista.`);
    }

    removerDoFinal() {
        if (this.cauda === null) {
            console.log("A lista está vazia!");
            return null;
        }

        const removido = this.cauda;
        if (this.cabeca === this.cauda) {
            this.cabeca = null;
            this.cauda = null;
        } else {
            this.cauda = this.cauda.anterior;
            this.cauda.proximo = null;
        }

        this.tamanho--;
        console.log(`Removido "${removido.valor}" do Final da Lista.`);
        return removido.valor;
    }

    imprimirAmbasDirecoes() {
        let atual = this.cabeca;
        let saidaFrente = "Caminho (Início ao Fim): ";
        while (atual !== null) {
            saidaFrente += `${atual.valor} <-> `;
            atual = atual.proximo;
        }
        saidaFrente += "null";
        console.log(saidaFrente);

        let atualTras = this.cauda;
        let saidaTras = "Caminho (Fim ao Início): ";
        while (atualTras !== null) {
            saidaTras += `${atualTras.valor} <-> `;
            atualTras = atualTras.anterior;
        }
        saidaTras += "null";
        console.log(saidaTras);
    }
}

console.log("--- Exercício 3: Lista Duplamente Encadeada ---");
const listaDupla = new ListaDuplamenteEncadeada();

listaDupla.inserirNoInicio(3);
listaDupla.inserirNoInicio(2);
listaDupla.inserirNoInicio(1);
listaDupla.imprimirAmbasDirecoes();

listaDupla.removerDoFinal();
listaDupla.imprimirAmbasDirecoes();
