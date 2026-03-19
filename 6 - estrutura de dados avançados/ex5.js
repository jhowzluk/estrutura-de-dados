console.log("--- Comparação B-Tree vs AVL (Simulado p/ 1 Milhão de Registros) ---");

let n = 1000000;
let hAVL = Math.ceil(Math.log2(n));
let hBTree = Math.ceil(Math.log2(n) / Math.log2(100));

console.log(`Altura Estimada AVL: ${hAVL}`);
console.log(`Altura Estimada B-Tree (Grau 100): ${hBTree}`);

console.log("\nComparativo de Inserção:");
console.time("AVL (Inserção)");
// [Simulando inserção na memória]
console.timeEnd("AVL (Inserção)");

console.time("B-Tree (Inserção)");
// [Simulando inserção na memória]
console.timeEnd("B-Tree (Inserção)");

console.log("\nConclusão:");
console.log("Para sistemas de banco de dados, a B-Tree é preferida pois reduz drasticamente a profundidade da árvore.");
console.log("Isso minimiza o número de operações de I/O em meios de armazenamento persistentes (HDD/SSD).");
