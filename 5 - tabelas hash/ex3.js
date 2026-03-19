class TabelaHashEnderecamentoAberto {
    constructor(tamanho = 10) {
        this.tabela = new Array(tamanho).fill(null);
        this.tamanho = tamanho;
        this.contador = 0;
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
        if (this.contador >= this.tamanho) {
            console.log("Tabela Hash Cheia (Linear Probing)!");
            return false;
        }

        let indice = this.hash(chave);
        while (this.tabela[indice] !== null && this.tabela[indice].chave !== chave && !this.tabela[indice].deletado) {
            indice = (indice + 1) % this.tamanho;
        }

        if (this.tabela[indice] === null || this.tabela[indice].deletado) {
            this.contador++;
        }
        this.tabela[indice] = { chave, valor, deletado: false };
        return true;
    }

    buscar(chave) {
        let indiceOriginal = this.hash(chave);
        let indice = indiceOriginal;
        while (this.tabela[indice] !== null) {
            if (this.tabela[indice].chave === chave && !this.tabela[indice].deletado) {
                return this.tabela[indice].valor;
            }
            indice = (indice + 1) % this.tamanho;
            if (indice === indiceOriginal) break;
        }
        return null;
    }

    remover(chave) {
        let indiceOriginal = this.hash(chave);
        let indice = indiceOriginal;
        while (this.tabela[indice] !== null) {
            if (this.tabela[indice].chave === chave && !this.tabela[indice].deletado) {
                this.tabela[indice].deletado = true;
                this.contador--;
                return true;
            }
            indice = (indice + 1) % this.tamanho;
            if (indice === indiceOriginal) break;
        }
        return false;
    }
}

const th = new TabelaHashEnderecamentoAberto(5);
th.inserir("1", "A");
th.inserir("2", "B");
th.inserir("3", "C");
th.inserir("4", "D");
th.inserir("5", "E");
th.inserir("6", "F"); // Deve mostrar que está cheia

console.log("Busca '3':", th.buscar("3"));
th.remover("3");
console.log("Busca '3' após remover:", th.buscar("3"));
console.log("Carga da tabela:", th.contador / th.tamanho);
