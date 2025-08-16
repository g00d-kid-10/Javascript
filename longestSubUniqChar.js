var lengthOfLongestSubstring = function(s) {
    var mx = 0;
    for(var i=0; s[i]!=undefined; i++) {
        var arr = new Array(256).fill(0)
        for(var j=i; s[j]!=undefined; j++) {
            if(arr[s[j].charCodeAt()] == 1) {
                break;
            }
            else {
                mx = (mx>j-i+1) ? mx : j-i+1;
                arr[s[j].charCodeAt()] = 1
            }
        }
    }
    return mx
};