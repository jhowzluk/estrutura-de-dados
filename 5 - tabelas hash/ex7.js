function hashPersonalizada(str, tamanho = 100) {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 33) ^ str.charCodeAt(i);
    }
    return Math.abs(hash) % tamanho;
}

const dadosTeste = [];
for (let i = 0; i < 500; i++) dadosTeste.push("palavra_" + i);

const buckets = new Array(100).fill(0);
dadosTeste.forEach(d => {
    const indice = hashPersonalizada(d);
    buckets[indice]++;
});

let colisoesTotal = 0;
buckets.forEach(count => {
    if (count > 1) colisoesTotal += (count - 1);
});

console.log("Distribuição dos Índices (Frequência em 100 Buckets):");
process.stdout.write(buckets.join(",") + "\n");
console.log(`Total de Elementos: ${dadosTeste.length}`);
console.log(`Proporção de Colisões: ${(colisoesTotal / dadosTeste.length * 100).toFixed(2)}%`);
console.log("Sugestão de melhoria: Aumentar o tamanho da tabela ou usar uma função com melhor dispersão (ex: MurmurHash)");
