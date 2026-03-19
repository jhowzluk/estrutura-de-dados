function fatorial(n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

const n = 5;
console.log(`Fatorial de ${n}: ${fatorial(n)}`);
console.log("Complexidade de Tempo: O(n)");
