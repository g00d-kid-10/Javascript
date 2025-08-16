var mySqrt = function(x) {
    if(x==0||x==1)
        return x
    
    var l=0, u=x/2, m
    while(l<=u) {
        m = l+Math.floor((u-l)/2)
        if(m == Math.floor(x/m)) {
            return m
        } else if(m < Math.floor(x/m)) {
            l = m+1
        } else {
            u = m-1
        }
    }
    
    return (l<u) ? l : u;
};

console.log(mySqrt(14))