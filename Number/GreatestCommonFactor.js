let a = 12
let b = 36

while (b!==0){
    let reminder = a%b
    a=b
    b=reminder
}
console.log(a)

