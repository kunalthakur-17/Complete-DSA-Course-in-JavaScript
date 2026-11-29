// Second Largest element

// let arr = [10,20,2,23,12,42]

// let largest = -Infinity
// let second = -Infinity

// for(let i = 0; i<arr.length; i++){
//     if(arr[i]>largest){
//         second = largest
//         largest = arr[i]
//     }else if(arr[i]>second && arr[i]!==largest){
//         second = arr[i]
//     }

// }

// if(second === -Infinity){
//     console.log("There is no second largest element")
// }else{
//     console.log("The second largest value is: ", second);
    
// }


// let arr = [1,2,3,4,5,6,7,8]

// function findSecondLargest(arr){
// let largest = -Infinity
// let secondLargest = -Infinity
// for(let i= 0; i<arr.length; i++){
//     if(arr[i]>largest){
//         secondLargest = largest
//         largest = arr[i]
//     }else if(arr[i]>secondLargest && arr[i]!==largest){
// secondLargest = arr[i]
//     }

// }
//  if (secondLargest === -Infinity) {
//         return "There is no second largest element"
//     } else {
//         return "The second largest value is: " + secondLargest
//     }
// }

// console.log(findSecondLargest(arr))


let arr = [1,2,3,4,5,6,7,8]

function findSecondLargest(arr){
    let largest = -Infinity;
    let secondLargest = -Infinity
    for(let i =0; i<arr.length; i++){
        if(arr[i]>largest){
            secondLargest = largest
            largest = arr[i]
        }else if(arr[i]>secondLargest&& arr[i]!==largest){
            secondLargest = arr[i]
        }
    }
     if (secondLargest === -Infinity) {
        return "There is no second largest element"
    } else {
        return "The second largest value is: " + secondLargest
    }

}


console.log(findSecondLargest(arr))