//not working ont it 

const isOpen = bracket => bracket =='[' || bracket =='(' || bracket =='{'
const isMatch = (a, b) => {
    return (a == ')' && b == '(') || (a == ']' && b == '[') || (a == '}' && b == '{')
}
const validPar = (str) => {
    let para = str.split("")
    let stack = new Array()
    for(let i of para) {
        if(isOpen(i)) {
            stack.push()
        } else {
            isMatch(i, stack[stack.length - 1])
            stack.pop
        }
    }
    return stack.length == 0
}
console.log(validPar("[{)}]"))