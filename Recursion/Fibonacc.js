// Fibonacc 

// function Fibonacc(n){
//     if(n===0)return 0
//     if(n===1)return 1
//     return Fibonacc(n-1)+Fibonacc(n-2)
// }
// console.log(Fibonacc(10));


function Fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    let result = Fibonacci(n - 1);

    result.push(
        result[result.length - 1] +
        result[result.length - 2]
    );

    return result;
}

console.log(Fibonacci(10));