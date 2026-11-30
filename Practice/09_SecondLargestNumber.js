// Create a function that takes an array and returns the second largest number in the array.
let arr = [21,32,2,3,2,4,3,5,5788979656,5,,7,8,9,789,809,8,67,56]
function findSecondLargestNum(arr){
    let first = -Infinity;
    let second = -Infinity;
    for(let i = 0; i< arr.length; i++){
       if(arr[i]>first){
         let temp = arr[i]
        first = second 
        second= temp
       }else if(arr[i]>second && arr[i]!==first){
        second = arr[i]
       }

    }
return second
}

console.log(findSecondLargestNum(arr))
console.log(findSecondLargestNum([1,2,3,4,5,67,8]))
console.log(findSecondLargestNum([23,223,232,2,1,12,13,42,434,545,657]))
console.log(findSecondLargestNum([343,56,57,34,45,67,68,9564,43,43,446,56,,767,86,5]))