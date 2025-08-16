let arr = [2, 3, 56]
let obj

const show = (obj) => {
    console.log(obj)
}

const modifyArr = (arr, callback) => {
	arr.push(200)
	callback(arr)
}

modifyArr(arr, show)

// function myCalc(num1, num2, num3, mycallback)
// {
//   const sum = num1+num2;
//   mycallback(sum,num3);
// }

// myCalc(5, 5, 10, (sum,num3)=>{const ans = sum*num3; console.log(ans);})