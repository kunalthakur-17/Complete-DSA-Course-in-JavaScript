// Create a function to remove duplicates from an array.


let arr = [1, 2, 3, 4, 5, 6, 6, 7, 7, 5, 1, 2, 3]

function removeDuplicate(arr) {
    let newArr = []
    for (let i = 0; i < arr.length; i++) {
        if (!newArr.includes(arr[i])) {
            newArr.push(arr[i])
        }
    }
    return newArr
}

console.log(removeDuplicate(arr))