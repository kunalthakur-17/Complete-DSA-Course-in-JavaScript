// Create a function that takes an array and returns the second largest number in the array.
function findSecondLargestNum(arr) {
    let first = -Infinity;
    let second = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > first) {
            second = first;
            first = arr[i];
        } else if (arr[i] > second && arr[i] !== first) {
            second = arr[i];
        }
    }

    return second === -Infinity ? null : second;
}

console.log(findSecondLargestNum(arr))
console.log(findSecondLargestNum([1,2,3,4,5,67,8]))
console.log(findSecondLargestNum([23,223,232,2,1,12,13,42,434,545,657]))
console.log(findSecondLargestNum([343,56,57,34,45,67,68,9564,43,43,446,56,,767,86,5]))