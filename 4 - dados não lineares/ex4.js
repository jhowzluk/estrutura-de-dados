class Grafo {
    constructor() {
        this.listaAdjacencia = {};
    }

    adicionarVertice(v) {
        if (!this.listaAdjacencia[v]) this.listaAdjacencia[v] = [];
    }

    adicionarAresta(v1, v2) {
        this.listaAdjacencia[v1].push(v2);
        this.listaAdjacencia[v2].push(v1);
    }

    bfs(inicio) {
        const fila = [inicio];
        const resultado = [];
        const visitados = {};
        visitados[inicio] = true;

        while (fila.length) {
            const v = fila.shift();
            resultado.push(v);

            this.listaAdjacencia[v].forEach(vizinho => {
                if (!visitados[vizinho]) {
                    visitados[vizinho] = true;
                    fila.push(vizinho);
                }
            });
        }
        return resultado;
    }

    dfs(inicio) {
        const visitados = {};
        const resultado = [];
        const dfsHelper = (v) => {
            if (!v) return;
            visitados[v] = true;
            resultado.push(v);
            this.listaAdjacencia[v].forEach(vizinho => {
                if (!visitados[vizinho]) dfsHelper(vizinho);
            });
        };
        dfsHelper(inicio);
        return resultado;
    }
}

class GrafoDirecionadoPonderado {
    constructor() {
        this.adj = {};
    }

    addVertice(v) {
        if (!this.adj[v]) this.adj[v] = [];
    }

    addAresta(u, v, peso) {
        this.adj[u].push({ no: v, peso });
    }

    dijkstra(inicio, fim) {
        const distancias = {};
        const anterior = {};
        const fila = [];

        Object.keys(this.adj).forEach(v => {
            distancias[v] = v === inicio ? 0 : Infinity;
            fila.push(v);
        });

        while (fila.length) {
            fila.sort((a, b) => distancias[a] - distancias[b]);
            const u = fila.shift();

            if (u === fim) {
                const caminho = [];
                let atual = fim;
                while (anterior[atual]) {
                    caminho.push(atual);
                    atual = anterior[atual];
                }
                caminho.push(inicio);
                return caminho.reverse();
            }

            if (distancias[u] === Infinity) break;

            this.adj[u].forEach(vizinho => {
                const alt = distancias[u] + vizinho.peso;
                if (alt < distancias[vizinho.no]) {
                    distancias[vizinho.no] = alt;
                    anterior[vizinho.no] = u;
                }
            });
        }
    }
}

const g = new Grafo();
["A", "B", "C", "D", "E"].forEach(v => g.adicionarVertice(v));
g.adicionarAresta("A", "B");
g.adicionarAresta("A", "C");
g.adicionarAresta("B", "D");
g.adicionarAresta("C", "E");

console.log("BFS (inicio A):", g.bfs("A"));
console.log("DFS (inicio A):", g.dfs("A"));

const gd = new GrafoDirecionadoPonderado();
["A", "B", "C", "D"].forEach(v => gd.addVertice(v));
gd.addAresta("A", "B", 4);
gd.addAresta("A", "C", 2);
gd.addAresta("C", "B", 1);
gd.addAresta("B", "D", 5);
gd.addAresta("C", "D", 8);

console.log("Dijkstra A -> D:", gd.dijkstra("A", "D"));
