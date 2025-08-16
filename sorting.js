var sample = [0, 100, 89, -5, 4, 2, 3, 0, -9];

const bubbleSort = function(arr) {
    for(let i = 0; i < arr.length - 1; i++) {
        for(let j = 1; j < arr.length; j++) {
            if(arr[j - 1] > arr[j]) {
                [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
            }
        }
    }
    return arr;
}

const insertionSort = function(arr) {
    for(let i = 0; i < arr.length - 1; i++) {
        for(j = i + 1; j > 0; j--) {
            if(arr[j - 1] > arr[j]) {
                [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
            }
        }
    }
    return arr;
}

const selectionSort = function(arr) {
    for(let i = 0; i < arr.length - 1; i++) {
        let min = i;
        for(let j = i + 1; j < arr.length; j++) {
            min = (arr[j] < arr[min]) ? j : min;
        }
        if(min != i) [arr[i], arr[min]] = [arr[min], arr[i]];
    }
    return arr;
}

const bubbleSorted = bubbleSort(sample); console.log(bubbleSorted);
const insertionSorted = insertionSort(sample); console.log(insertionSorted);
const selectionSorted = selectionSort(sample); console.log(selectionSorted);