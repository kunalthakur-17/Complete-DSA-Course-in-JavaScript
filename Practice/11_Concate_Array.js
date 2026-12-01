// Write a program that combines two arrays into a single array without using concat().

function concateArr(arr1, arr2){
    let newArr = []
    for(let i of arr1){
        newArr.push(i)
    }
    for(let i of arr2){
        newArr.push(i)
    }

    return newArr
}

console.log(concateArr([1,2,3,4,5],[6,7,8,9,10]))