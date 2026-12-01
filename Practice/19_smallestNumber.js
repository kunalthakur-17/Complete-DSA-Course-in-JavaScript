// Write a function that accepts an array of numbers and returns the smallest number


let arr = [1,2,34,56,43,34,355,6567,44,33]

function findSmallestNumber(arr){
    let smallest = arr[0]
    for(let i = 0; i<arr.length;i++){
        if(arr[i]<smallest){
            smallest = arr[i]
        }
    }
    return smallest
}

console.log(findSmallestNumber(arr))


// Write a function to find the second smallest number in an array.


function findSecondSmallestNumber(arr){
    let smallest
    let secondSmallest

    for(let i of arr){
        if(smallest === undefined || i < smallest){
            secondSmallest = smallest
            smallest = i
        }else if(i !== smallest && (secondSmallest === undefined || i < secondSmallest)){
            secondSmallest = i
        }
    }

    if(secondSmallest === undefined){
        throw new RangeError("Array must contain at least two distinct numbers")
    }

    return secondSmallest

}
console.log(findSecondSmallestNumber(arr))