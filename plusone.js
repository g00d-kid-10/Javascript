var plusOne = function(digits) {
    let n = digits.length-1
    
    for(let i=n; i>=0; i--) {
        console.log('i', i)

        if(digits[i]==9) {
            digits[i]=0
        } else {
            digits[i]++
            return digits
        }
    }
    digits.push(0)
    digits[0] = 1
    
    return digits
};

console.log(plusOne([9,9,9,9,9,9]))