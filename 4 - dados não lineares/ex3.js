class MaxHeap {
    constructor() {
        this.heap = [];
    }

    obterIndicePai(i) { return Math.floor((i - 1) / 2); }
    obterIndiceEsq(i) { return 2 * i + 1; }
    obterIndiceDir(i) { return 2 * i + 2; }

    trocar(i1, i2) {
        let temp = this.heap[i1];
        this.heap[i1] = this.heap[i2];
        this.heap[i2] = temp;
    }

    inserir(valor) {
        this.heap.push(valor);
        this.heapifyUp(this.heap.length - 1);
    }

    heapifyUp(indice) {
        while (indice > 0 && this.heap[indice] > this.heap[this.obterIndicePai(indice)]) {
            this.trocar(indice, this.obterIndicePai(indice));
            indice = this.obterIndicePai(indice);
        }
    }

    removerMaior() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();
        const maior = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown(0);
        return maior;
    }

    heapifyDown(indice) {
        const esq = this.obterIndiceEsq(indice);
        const dir = this.obterIndiceDir(indice);
        let maior = indice;

        if (esq < this.heap.length && this.heap[esq] > this.heap[maior]) maior = esq;
        if (dir < this.heap.length && this.heap[dir] > this.heap[maior]) maior = dir;

        if (maior !== indice) {
            this.trocar(indice, maior);
            this.heapifyDown(maior);
        }
    }
}

class FilaPrioridade {
    constructor() {
        this.maxHeap = new MaxHeap();
    }

    enqueue(valor) {
        this.maxHeap.inserir(valor);
    }

    dequeue() {
        return this.maxHeap.removerMaior();
    }
}

const fp = new FilaPrioridade();
[10, 5, 20, 30, 15].forEach(v => fp.enqueue(v));

console.log("--- Fila de Prioridades (Dequeuing...) ---");
console.log(fp.dequeue());
console.log(fp.dequeue());
console.log(fp.dequeue());
