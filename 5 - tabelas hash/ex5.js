class DicionarioHash {
    constructor(tamanho = 20) {
        this.tabela = new Array(tamanho).fill(null);
        this.tamanho = tamanho;
    }

    hash(palavra) {
        let soma = 0;
        for (let i = 0; i < palavra.length; i++) {
            soma += palavra.toLowerCase().charCodeAt(i);
        }
        return soma % this.tamanho;
    }

    armazenar(palavra, significado) {
        const indice = this.hash(palavra);
        if (this.tabela[indice] === null) {
            this.tabela[indice] = [{ palavra, significado }];
        } else {
            const bucket = this.tabela[indice];
            for (let item of bucket) {
                if (item.palavra.toLowerCase() === palavra.toLowerCase()) {
                    item.significado = significado;
                    return;
                }
            }
            bucket.push({ palavra, significado });
        }
    }

    recuperar(palavra) {
        const indice = this.hash(palavra);
        const bucket = this.tabela[indice];
        if (bucket) {
            for (let item of bucket) {
                if (item.palavra.toLowerCase() === palavra.toLowerCase()) return item.significado;
            }
        }
        return "Palavra não encontrada no dicionário.";
    }

    remover(palavra) {
        const indice = this.hash(palavra);
        const bucket = this.tabela[indice];
        if (bucket) {
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i].palavra.toLowerCase() === palavra.toLowerCase()) {
                    bucket.splice(i, 1);
                    return true;
                }
            }
        }
        return false;
    }
}

const dicionario = new DicionarioHash();
dicionario.armazenar("Algoritmo", "Um conjunto de regras passo a passo para resolver um problema.");
dicionario.armazenar("Hash", "Um valor numérico gerado por uma função que mapeia dados.");

console.log("Definição de Algoritmo:", dicionario.recuperar("Algoritmo"));
dicionario.remover("Algoritmo");
console.log("Definição de Algoritmo após remover:", dicionario.recuperar("Algoritmo"));
console.log("Definição de Inexistente:", dicionario.recuperar("Inexistente"));
