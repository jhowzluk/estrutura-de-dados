function torreDeHanoi(n, origem, destino, auxiliar) {
    if (n === 1) {
        console.log(`Mover disco 1 da haste ${origem} para haste ${destino}`);
        return;
    }
    torreDeHanoi(n - 1, origem, auxiliar, destino);
    console.log(`Mover disco ${n} da haste ${origem} para haste ${destino}`);
    torreDeHanoi(n - 1, auxiliar, destino, origem);
}

const nDiscos = 3;
torreDeHanoi(nDiscos, "A", "C", "B");

console.log(`Número de movimentos para resolver com ${nDiscos} discos: ${Math.pow(2, nDiscos) - 1}`);
console.log("Complexidade de tempo: O(2^n)");
