class TabelaHashEncadeamento {
    constructor(tamanho) {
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
            this.tabela[indice] = [{ chave, valor }];
        } else {
            this.tabela[indice].push({ chave, valor });
        }
    }
    buscar(chave) {
        const indice = this.hash(chave);
        const lista = this.tabela[indice];
        if (lista) {
            for (let item of lista) {
                if (item.chave === chave) return item.valor;
            }
        }
        return null;
    }
}

class TabelaHashEnderecamento {
    constructor(tamanho) {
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
        let indice = this.hash(chave);
        while (this.tabela[indice] !== null) {
            indice = (indice + 1) % this.tamanho;
        }
        this.tabela[indice] = { chave, valor };
    }
    buscar(chave) {
        let indiceOriginal = this.hash(chave);
        let indice = indiceOriginal;
        while (this.tabela[indice] !== null) {
            if (this.tabela[indice].chave === chave) return this.tabela[indice].valor;
            indice = (indice + 1) % this.tamanho;
            if (indice === indiceOriginal) break;
        }
        return null;
    }
}

const n = 1000;
const tamanhoTabela = Math.floor(n / 0.75);
const thE = new TabelaHashEncadeamento(tamanhoTabela);
const thA = new TabelaHashEnderecamento(tamanhoTabela);

console.time("Encadeamento (Inserção)");
for (let i = 0; i < n; i++) thE.inserir("key" + i, i);
console.timeEnd("Encadeamento (Inserção)");

console.time("Endereçamento (Inserção)");
for (let i = 0; i < n; i++) thA.inserir("key" + i, i);
console.timeEnd("Endereçamento (Inserção)");

console.time("Encadeamento (Busca)");
for (let i = 0; i < n; i++) thE.buscar("key" + i);
console.timeEnd("Encadeamento (Busca)");

console.time("Endereçamento (Busca)");
for (let i = 0; i < n; i++) thA.buscar("key" + i);
console.timeEnd("Endereçamento (Busca)");
