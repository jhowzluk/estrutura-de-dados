function selectionSort(arr) {
    let comparacoes = 0;
    let trocas = 0;
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            comparacoes++;
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            trocas++;
        }
    }
    return { arr, comparacoes, trocas };
}

function insertionSortStrings(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j].localeCompare(key) > 0) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

const lista = [64, 25, 12, 22, 11, 88, 5, 33, 44, 10];
const resSelection = selectionSort([...lista]);
console.log("Selection Sort (Inteiros):", resSelection.arr);
console.log(`Comparações: ${resSelection.comparacoes}, Trocas: ${resSelection.trocas}`);

const strings = ["Banana", "Maçã", "Abacaxi", "Pera", "Uva"];
console.log("Insertion Sort (Strings):", insertionSortStrings([...strings]));
