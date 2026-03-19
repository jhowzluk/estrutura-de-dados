function performanceTest(tamanhoTabela) {
    const tabela = new Array(tamanhoTabela).fill(null);
    const n = 500;

    function hash(chave) {
        let soma = 0;
        let strChave = chave.toString();
        for (let i = 0; i < strChave.length; i++) {
            soma += strChave.charCodeAt(i);
        }
        return soma % tamanhoTabela;
    }

    function inserir(chave, valor) {
        let indice = hash(chave);
        if (tabela[indice] === null) tabela[indice] = [{ chave, valor }];
        else tabela[indice].push({ chave, valor });
    }

    function buscar(chave) {
        let indice = hash(chave);
        let bucket = tabela[indice];
        if (bucket) {
            for (let item of bucket) if (item.chave === chave) return item.valor;
        }
    }

    function remover(chave) {
        let indice = hash(chave);
        let bucket = tabela[indice];
        if (bucket) {
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i].chave === chave) {
                    bucket.splice(i, 1);
                    return true;
                }
            }
        }
        return false;
    }

    for (let i = 0; i < n; i++) inserir("key" + i, i);

    console.log(`\n--- Teste com Tabela Tamanho ${tamanhoTabela} (500 Elementos) ---`);
    console.time("Tempo de Busca (Média p/ 500)");
    for (let i = 0; i < n; i++) buscar("key" + i);
    console.timeEnd("Tempo de Busca (Média p/ 500)");

    console.time("Tempo de Remoção (Média p/ 500)");
    for (let i = 0; i < n; i++) remover("key" + i);
    console.timeEnd("Tempo de Remoção (Média p/ 500)");
}

[50, 100, 250].forEach(t => performanceTest(t));
