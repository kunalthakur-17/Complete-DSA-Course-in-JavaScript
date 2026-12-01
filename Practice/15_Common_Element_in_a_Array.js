// Create a program that finds the intersection of two arrays (common elements).

// let arr1= [1,2,3,4,5,6]
// let arr2 = [2,4,6,8,2,4,6,8]

// function findCommonElements(arr1,arr2){
//     let newArr = []

//     for(let i of arr1){
//         for(let j of arr2){
//             if(i===j){
//                 newArr.push(i)
//             }
//         }
//     }
//     return newArr

// }
// console.log(findCommonElements(arr1,arr2))


// Create a program that finds the intersection of two arrays (common elements). without duplicate


// let arr1= [1,2,3,4,5,6]
// let arr2 = [2,4,6,8,2,4,6,8]

// function findCommonElements(arr1,arr2){
//     let newArr = []
//     let result = []

//     for(let i of arr1){
//         for(let j of arr2){
//             if(i===j){
//                 newArr.push(i)
//             }
//         }
//     }
//     for(let i of newArr){
//         if(!result.includes(i)){
//             result.push(i)
//         }
//     }
//     return result

// }
// console.log(findCommonElements(arr1,arr2))

// Find the elements that exist in the first array but NOT in the second array.



// let arr1 = [1, 2, 3, 4, 5, 6]
// let arr2 = [2, 4, 6, 8]

// function findDifferentElements(arr1, arr2) {
//     let result = []

//     for (let i of arr1) {
//         if (!arr2.includes(i)) {
//             result.push(i)
//         }
//     }

//     return result
// }

// console.log(findDifferentElements(arr1, arr2))


// Find elements that exist in the second array but NOT in the first array.

let arr1 = [1, 2, 3, 4, 5, 6]
let arr2 = [2, 4, 6, 8, 10]

function findDifferentElements(arr1, arr2){

    let result = []

    for(let i of arr2){
        if(!arr1.includes(i)){
            result.push(i)
        }
    }

    return result

}

console.log(findDifferentElements(arr1, arr2))