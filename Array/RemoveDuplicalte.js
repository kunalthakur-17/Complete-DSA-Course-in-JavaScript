// Remove Duplicates


let arr = [1,2,3,4,5,6,1,2,3,4,5,6]

let secondArr =[]

for(let i =0; i<arr.length; i++){
    if(!secondArr.includes(arr[i])){
        secondArr.push(arr[i])
    }
}

console.log(secondArr)