class FilaBanco {
    constructor() {
        this.clientes = [];
    }

    chegadaCliente(nome) {
        this.clientes.push(nome);
        console.log(`Cliente "${nome}" entrou na fila do banco.`);
    }

    atenderCliente() {
        if (this.estaVazia()) {
            console.log("A fila do banco está vazia! Nenhum cliente para atender.");
            return null;
        }
        const atendido = this.clientes.shift();
        console.log(`Atendendo cliente: "${atendido}".`);
        return atendido;
    }

    estaVazia() {
        return this.clientes.length === 0;
    }
}

class FilaCircular {
    constructor(capacidade) {
        this.capacidade = capacidade;
        this.itens = new Array(capacidade);
        this.frente = -1;
        this.tras = -1;
    }

    isFull() {
        return (this.tras + 1) % this.capacidade === this.frente;
    }

    isEmpty() {
        return this.frente === -1;
    }

    enqueue(valor) {
        if (this.isFull()) {
            console.log(`Fila Circular Cheia! Não é possível inserir "${valor}".`);
            return false;
        }
        if (this.frente === -1) this.frente = 0;
        this.tras = (this.tras + 1) % this.capacidade;
        this.itens[this.tras] = valor;
        console.log(`Enfileirado na Fila Circular: "${valor}".`);
        return true;
    }

    dequeue() {
        if (this.isEmpty()) {
            console.log("Fila Circular Vazia! Nada para remover.");
            return null;
        }
        const itemRemovido = this.itens[this.frente];
        if (this.frente === this.tras) {
            this.frente = -1;
            this.tras = -1;
        } else {
            this.frente = (this.frente + 1) % this.capacidade;
        }
        console.log(`Desenfileirado da Fila Circular: "${itemRemovido}".`);
        return itemRemovido;
    }
}

console.log("--- Exercício 5: Banco ---");
const banco = new FilaBanco();
banco.chegadaCliente("João");
banco.chegadaCliente("Maria");
banco.chegadaCliente("José");
banco.atenderCliente();
banco.atenderCliente();
banco.atenderCliente();
banco.atenderCliente();

console.log("\n--- Exercício 5: Fila Circular ---");
const filaCircular = new FilaCircular(3);
filaCircular.enqueue("A");
filaCircular.enqueue("B");
filaCircular.enqueue("C");
filaCircular.enqueue("D");
filaCircular.dequeue();
filaCircular.enqueue("D");
filaCircular.dequeue();
filaCircular.dequeue();
filaCircular.dequeue();
