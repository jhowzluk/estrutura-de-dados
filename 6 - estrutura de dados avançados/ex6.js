class BancoDadosSimulado {
    constructor(tamanhoTabela) {
        this.tamanhoTabela = tamanhoTabela;
        this.alturaArvB = Math.ceil(Math.log2(tamanhoTabela) / Math.log2(100)); // Simula grau 100
    }

    explicarIndice() {
        console.log("Índices em Banco de Dados:");
        console.log("Uma B-Tree armazena chaves (ex: IDs de usuário) e ponteiros (offsets no arquivo de dados).");
        console.log("Para encontrar o registro #500.000, não percorremos todos. Atravessamos os níveis da B-Tree.");
    }

    simularBusca(id) {
        console.log(`\nBuscando registro com ID ${id} em tabela de ${this.tamanhoTabela.toLocaleString()} registros...`);
        console.log(`- Operações de leitura de bloco (I/O) estimadas com B-Tree: ${this.alturaArvB}`);
        console.log(`- Operações estimadas se fosse lista linear: ${this.tamanhoTabela / 2} (em média)`);
    }

    listarBeneficios() {
        console.log("\nBenefícios:");
        console.log("1. Buscas rápidas O(log n) com base grande.");
        console.log("2. Menor movimentação de cabeçote (discos rígidos) ou leitura de blocos de memória flash.");
        console.log("3. Suporte eficiente para buscas de intervalo (Range Scans) quando o percurso é feito in-order.");
    }
}

const db = new BancoDadosSimulado(10000000); // 10 milhões de registros
db.explicarIndice();
db.simularBusca(5000000);
db.listarBeneficios();
