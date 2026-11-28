// PracticeRecursion.js

// print 1 to 10

// function printNumber(n){
//     if(n===0)return
//     printNumber(n-1)
//     console.log(n)
// }

// printNumber(10)


// sum of digits

function sumOfDigits(n){
    if(n===0)return 0
    return (n%10)+ sumOfDigits(Math.floor(n/10))

}
console.log(sumOfDigits(17041999))
console.log(sumOfDigits(9012000))