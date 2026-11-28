// input = hello
// output = olleh

function reversString(str){
let revers = ""
for(let i = str.length-1; i>=0;i--){
    revers += str[i]
}
return revers
}

console.log(reversString("Hello"))