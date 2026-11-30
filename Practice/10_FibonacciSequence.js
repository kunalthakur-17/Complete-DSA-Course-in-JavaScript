// Write a program that returns the Fibonacci sequence up to a given number of terms.

function FibonacciSequence(n){
if(n === 0) return [0]
if(n===1) return [1]
 if (n === 2) return [0, 1];
 let result = FibonacciSequence(n - 1);
 result.push(  result[result.length - 1] +
        result[result.length - 2])
return result

}
console.log(FibonacciSequence(5))