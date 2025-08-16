const arr = [4, 8, 9, 6, 7, 10];

arr.sort((a, b) => a - b);

const binarySearch = function(arr, target) {
    let low = 0, high = arr.length - 1;
    
    while(low <= high) {
        let mid = Math.floor((low + high)/2);
        console.log(arr[mid])
        if(arr[mid] === target) return true;
        if(arr[mid] > target) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return false;
}

console.log(binarySearch(arr, 8));