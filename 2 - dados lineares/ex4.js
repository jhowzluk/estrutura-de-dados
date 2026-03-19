class Pilha {
    constructor(limite = 10) {
        this.itens = [];
        this.limite = limite;
    }

    push(valor) {
        if (this.isFull()) {
            console.log("Erro: A pilha está cheia!");
            return false;
        }
        this.itens.push(valor);
        return true;
    }

    pop() {
        if (this.isEmpty()) {
            console.log("Erro: A pilha está vazia!");
            return null;
        }
        return this.itens.pop();
    }

    isEmpty() {
        return this.itens.length === 0;
    }

    isFull() {
        return this.itens.length === this.limite;
    }

    topo() {
        return this.itens[this.itens.length - 1];
    }
}

function verificarBalanceamento(expressao) {
    const pilha = new Pilha(expressao.length);

    for (let i = 0; i < expressao.length; i++) {
        let char = expressao[i];

        if (char === '(') {
            pilha.push(char);
        } else if (char === ')') {
            if (pilha.isEmpty()) {
                console.log(`Expressão "${expressao}" NÃO está balanceada.`);
                return false;
            }
            pilha.pop();
        }
    }

    if (pilha.isEmpty()) {
        console.log(`Expressão "${expressao}" está BALANCEADA.`);
        return true;
    } else {
        console.log(`Expressão "${expressao}" NÃO está balanceada.`);
        return false;
    }
}

console.log("--- Exercício 4: Pilha ---");
verificarBalanceamento("((1+2) * (3/4))");
verificarBalanceamento("((1+2) * (3/4)");
verificarBalanceamento("(1+2)) * (3/4)");
