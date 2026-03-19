function fibonacciRecursivo(n) {
    if (n <= 1) return n;
    return fibonacciRecursivo(n - 1) + fibonacciRecursivo(n - 2);
}

function fibonacciOtimizado(n, memo = {}) {
    if (n <= 1) return n;
    if (n in memo) return memo[n];
    memo[n] = fibonacciOtimizado(n - 1, memo) + fibonacciOtimizado(n - 2, memo);
    return memo[n];
}

const n = 10;
console.log(`Fibonacci de ${n} (Recursivo): ${fibonacciRecursivo(n)}`);
console.log(`Fibonacci de ${n} (Otimizado/Memo): ${fibonacciOtimizado(n)}`);
console.log("Complexidade da recursiva: O(2^n)");
console.log("Sugestão de otimização: Memoization ou abordagem iterativa (O(n))");
