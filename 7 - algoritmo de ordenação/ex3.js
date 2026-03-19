function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const meio = Math.floor(arr.length / 2);
    const esquerda = mergeSort(arr.slice(0, meio));
    const direita = mergeSort(arr.slice(meio));
    return merge(esquerda, direita);
}

function merge(esquerda, direita) {
    let resultado = [];
    let i = 0, j = 0;
    while (i < esquerda.length && j < direita.length) {
        if (esquerda[i] < direita[j]) resultado.push(esquerda[i++]);
        else resultado.push(direita[j++]);
    }
    return resultado.concat(esquerda.slice(i)).concat(direita.slice(j));
}

function quickSort(arr) {
    if (arr.length <= 1) return arr;
    let pivot = arr[Math.floor(arr.length / 2)];
    let esquerda = [], direita = [], meio = [];
    for (let x of arr) {
        if (x < pivot) esquerda.push(x);
        else if (x > pivot) direita.push(x);
        else meio.push(x);
    }
    return quickSort(esquerda).concat(meio).concat(quickSort(direita));
}

function medianOfThree(arr, low, high) {
    let mid = Math.floor((low + high) / 2);
    let vals = [ { v: arr[low], i: low }, { v: arr[mid], i: mid }, { v: arr[high], i: high } ];
    vals.sort((a, b) => a.v - b.v);
    return vals[1].i;
}

function quickSortMediana(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        let pIdx = partition(arr, low, high);
        quickSortMediana(arr, low, pIdx - 1);
        quickSortMediana(arr, pIdx + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    let mIdx = medianOfThree(arr, low, high);
    [arr[mIdx], arr[high]] = [arr[high], arr[mIdx]];
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

const randomData = Array.from({ length: 50 }, () => Math.floor(Math.random() * 100));
console.time("Merge Sort (50 elementos)");
mergeSort([...randomData]);
console.timeEnd("Merge Sort (50 elementos)");

console.time("Quick Sort (50 elementos)");
quickSort([...randomData]);
console.timeEnd("Quick Sort (50 elementos)");

const largeData = Array.from({ length: 1000 }, () => Math.floor(Math.random() * 1000));
console.time("Quick Sort Original (1000 elementos)");
quickSort([...largeData]);
console.timeEnd("Quick Sort Original (1000 elementos)");

console.time("Quick Sort Mediana (1000 elementos)");
quickSortMediana([...largeData]);
console.timeEnd("Quick Sort Mediana (1000 elementos)");
