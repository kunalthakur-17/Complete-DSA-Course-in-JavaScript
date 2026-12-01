// Create a function that takes an array and returns the second largest number in the array.
// let arr = [10, 5, 20, 3, 8, 3]
// function findSecondLargestNum(arr) {
//     let first = -Infinity;
//     let second = -Infinity;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > first) {
//             second = first;
//             first = arr[i];
//         } else if (arr[i] > second && arr[i] !== first) {
//             second = arr[i];
//         }
//     }

//     return second === -Infinity ? null : second;
// }

// console.log(findSecondLargestNum(arr))
// console.log(findSecondLargestNum([1,2,3,4,5,67,8]))
// console.log(findSecondLargestNum([23,223,232,2,1,12,13,42,434,545,657]))
// console.log(findSecondLargestNum([343,56,57,34,45,67,68,9564,43,43,446,56,,767,86,5]))


let arr = [10, 5, 20, 3, 8, 3]
function findSecondLargestNum(arr) {
    let largest = -Infinity
    let secondLargest = -Infinity
    for(let i of arr){
        if(i>largest){
            secondLargest=largest
            largest = i
        }else if(i>secondLargest && i!==largest){
            secondLargest= i
        }
    }
    return secondLargest === -Infinity ? null : secondLargest
}

console.log(findSecondLargestNum(arr))
console.log(findSecondLargestNum([1,2,3,4,5,6]))
console.log(findSecondLargestNum([11,21,31,41,51]))