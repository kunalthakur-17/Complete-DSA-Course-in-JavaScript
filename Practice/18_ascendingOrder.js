// Write a program that sorts an array of numbers in ascending order.


function ascendingOrder(arr){
let result = arr.sort((a,b)=>a-b)
return result
}
console.log(ascendingOrder([70,40,50,60,10,20,30]))


// Write a function to sort an array in descending order.
function descendingOrder(arr){
let result = arr.sort((a,b)=>b-a)
return result
}
console.log(descendingOrder([70,40,50,60,10,20,30]))

// Sort an array of numbers without using the built-in sort() method.


// Expected output:
// [10, 20, 30, 40, 50]

let arr = [40, 10, 30, 20, 50];

for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}

console.log(arr); // [10, 20, 30, 40, 50]