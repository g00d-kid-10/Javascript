let arr = [1, [2, 4], 5];

// Deep Copy
let deep = JSON.parse(JSON.stringify(arr));

// Shallow Copy
let shallow = arr.slice();

arr[1][0] = 100;

console.log(deep);
console.log(shallow);