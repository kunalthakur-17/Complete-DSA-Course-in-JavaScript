// input = 4321
// output = 1234

let num= 4321
let revers = 0

while(num>0){
let lastDigit  = num%10
revers = revers*10+lastDigit
num = Math.floor(num/10)
}

console.log(revers)