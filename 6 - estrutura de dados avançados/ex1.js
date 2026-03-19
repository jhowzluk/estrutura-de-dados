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

    union(i, j) {
        let rootI = this.find(i);
        let rootJ = this.find(j);

        if (rootI !== rootJ) {
            if (this.rank[rootI] < this.rank[rootJ]) {
                this.parent[rootI] = rootJ;
            } else if (this.rank[rootI] > this.rank[rootJ]) {
                this.parent[rootJ] = rootI;
            } else {
                this.parent[rootI] = rootJ;
                this.rank[rootJ]++;
            }
            return true;
        }
        return false;
    }
}

const nVertices = 5;
const uf = new UnionFind(nVertices);
const edges = [[0, 1], [1, 2], [3, 4]];

edges.forEach(([u, v]) => uf.union(u, v));

let componentes = {};
for (let i = 0; i < nVertices; i++) {
    let raiz = uf.find(i);
    if (!componentes[raiz]) componentes[raiz] = [];
    componentes[raiz].push(i);
}

console.log("Componentes Conectados:");
console.log(Object.values(componentes));
