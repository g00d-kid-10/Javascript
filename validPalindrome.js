var isPalindrome = function(s) {
    const temp = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, "").split("")
    let l = 0;
    let r = temp.length-1;
    while(l<r) {
        if(temp[l]!=temp[r]) {
            console.log('l', temp[l])
            console.log('r', temp[r])
            return false;
        }
        l++; r--;
    }
    return true;
};

console.log(isPalindrome("A man, a plan, a canal: Panama"))