const n = 4;
const grafoMatriz = [
    [0, 3, Infinity, 7],
    [8, 0, 2, Infinity],
    [5, Infinity, 0, 1],
    [2, Infinity, Infinity, 0]
];

function dijkstra(grafo, inicio) {
    const dist = Array(n).fill(Infinity);
    const visitado = Array(n).fill(false);
    dist[inicio] = 0;

    for (let count = 0; count < n - 1; count++) {
        let u = -1;
        for (let i = 0; i < n; i++) {
            if (!visitado[i] && (u === -1 || dist[i] < dist[u])) u = i;
        }

        visitado[u] = true;

        for (let v = 0; v < n; v++) {
            if (!visitado[v] && grafo[u][v] !== Infinity && dist[u] + grafo[u][v] < dist[v]) {
                dist[v] = dist[u] + grafo[u][v];
            }
        }
    }
    return dist;
}

function floydWarshall(grafo) {
    const dist = grafo.map(fila => [...fila]);

    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    return dist;
}

console.log("--- Dijkstra from node 0 ---");
console.log(dijkstra(grafoMatriz, 0));

console.log("--- Floyd-Warshall (All Pairs) ---");
console.log(floydWarshall(grafoMatriz));
