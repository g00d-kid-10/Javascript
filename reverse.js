//My Logic
const reverseString1 = (str) => {
    let n = str.length
    let ans = new Array();
    for(let i=0; i<n/2; i++) {
        let x = str[i]
        ans[i] = str[n-1-i]
        ans[n-1-i] = x
    }
    return ans.join("")
}

//Net Pe
const reverseString2 = (str) => {
    let splitArray = str.split("")
    let reverseArray = splitArray.reverse()
    let joinedArray = reverseArray.join("")
    return joinedArray
}
let ans = reverseString1("Welcome to this Javascript Guide!")
console.log(ans)