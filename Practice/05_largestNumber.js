// Write a function that accepts an array of numbers and returns the largest number.


let arr = [1,2,34,56,43,34,355,6567,44,33]

function findLargestNumber(arr){
    let largest = arr[0]
    for(let i = 0; i<arr.length;i++){
        if(arr[i]>largest){
            largest = arr[i]
        }
    }
    return largest
}

console.log(findLargestNumber(arr))