// Recursion factorial


function factorial(n){
    if(n===1){
        return 1
    }
    return n*factorial(n-1)
}

console.log(factorial(5))

// -------------------------------------or-------------------------------------------

function funfactorial(n){
    let fact = 1
for(let i =1; i<=n;i++){
    fact = fact*i
}
return fact
}
console.log(funfactorial(10))