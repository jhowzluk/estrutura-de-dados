class Node {
    constructor(chave, valor) {
        this.chave = chave;
        this.valor = valor;
        this.proximo = null;
    }
}

class TabelaHashEncadeamento {
    constructor(tamanho = 10) {
        this.tabela = new Array(tamanho).fill(null);
        this.tamanho = tamanho;
    }

    hash(chave) {
        let soma = 0;
        let strChave = chave.toString();
        for (let i = 0; i < strChave.length; i++) {
            soma += strChave.charCodeAt(i);
        }
        return soma % this.tamanho;
    }

    inserir(chave, valor) {
        const indice = this.hash(chave);
        if (this.tabela[indice] === null) {
            this.tabela[indice] = new Node(chave, valor);
        } else {
            let atual = this.tabela[indice];
            while (atual.proximo !== null) {
                if (atual.chave === chave) {
                    atual.valor = valor;
                    return;
                }
                atual = atual.proximo;
            }
            if (atual.chave === chave) {
                atual.valor = valor;
            } else {
                atual.proximo = new Node(chave, valor);
            }
        }
    }

    buscar(chave) {
        const indice = this.hash(chave);
        let atual = this.tabela[indice];
        while (atual !== null) {
            if (atual.chave === chave) return atual.valor;
            atual = atual.proximo;
        }
        return null;
    }

    remover(chave) {
        const indice = this.hash(chave);
        let atual = this.tabela[indice];
        let anterior = null;
        while (atual !== null) {
            if (atual.chave === chave) {
                if (anterior === null) this.tabela[indice] = atual.proximo;
                else anterior.proximo = atual.proximo;
                return true;
            }
            anterior = atual;
            atual = atual.proximo;
        }
        return false;
    }
}

const th = new TabelaHashEncadeamento();
th.inserir("Brasil", "Brasília");
th.inserir("França", "Paris");
console.log("Busca Brasil:", th.buscar("Brasil"));
th.remover("Brasil");
console.log("Busca Brasil após remover:", th.buscar("Brasil"));
