var sum = function(arr) {
    var temp = 0
    var n = arr.length
    for(var i=0; i<n; i++) {
        temp += (i%2==0) ? arr[i] : -arr[i]
    }
    return temp
}