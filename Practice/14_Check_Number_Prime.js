// Write a function to check if a number is prime
// function checkPrime(num) {

//     if (num <= 1) {
//         return "Not Prime"
//     }

//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return "Not Prime"
//         }
//     }

//     return "Prime"
// }

// console.log(checkPrime(7))  // Prime
// console.log(checkPrime(10)) // Not Prime
// console.log(checkPrime(17)) // Prime
// console.log(checkPrime(1))  // Not Prime


function checkPrime(num) {
    if (num <= 1) {
        return "Not Prime"
    }
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return "Not Prime"
        }
    }
    return "Prime"
}

console.log(checkPrime(7))  // Prime
console.log(checkPrime(10)) // Not Prime
console.log(checkPrime(17)) // Prime
console.log(checkPrime(1))  // Not Prime