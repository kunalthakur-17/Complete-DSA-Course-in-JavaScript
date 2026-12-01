// Write a function to remove all falsy values from an array.  

function removeAllFalsy(arr){
    let result = []

    for(let i of arr){
        if(i){
            result.push(i)
        }
    }

    return result

}
console.log(removeAllFalsy([1,2,3,"Kunal", true, false,"",NaN, null,-1]))