class UnionFind {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = new Array(n).fill(0);
    }
    find(i) {
        if (this.parent[i] === i) return i;
        this.parent[i] = this.find(this.parent[i]);
        return this.parent[i];
    }
    union(u, v) {
        let rootU = this.find(u);
        let rootV = this.find(v);
        if (rootU !== rootV) {
            if (this.rank[rootU] < this.rank[rootV]) this.parent[rootU] = rootV;
            else if (this.rank[rootU] > this.rank[rootV]) this.parent[rootV] = rootU;
            else { this.parent[rootU] = rootV; this.rank[rootV]++; }
            return true;
        }
        return false;
    }
}

function kruskal(vertices, arestas) {
    const uf = new UnionFind(vertices);
    const mst = [];
    let pesoTotal = 0;

    arestas.sort((a, b) => a.peso - b.peso);

    for (let aresta of arestas) {
        if (uf.union(aresta.u, aresta.v)) {
            mst.push(aresta);
            pesoTotal += aresta.peso;
        }
    }
    return { mst, pesoTotal };
}

function temCiclo(vertices, arestas) {
    const uf = new UnionFind(vertices);
    for (let aresta of arestas) {
        if (!uf.union(aresta.u, aresta.v)) return true;
    }
    return false;
}

const n = 4;
const grafo = [
    { u: 0, v: 1, peso: 10 },
    { u: 0, v: 2, peso: 6 },
    { u: 0, v: 3, peso: 5 },
    { u: 1, v: 3, peso: 15 },
    { u: 2, v: 3, peso: 4 }
];

const resultado = kruskal(n, grafo);
console.log("Árvore Geradora Mínima (Kruskal):", resultado.mst);
console.log("Peso Total:", resultado.pesoTotal);

console.log("Existe ciclo no grafo original?", temCiclo(n, grafo));
