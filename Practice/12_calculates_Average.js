// Write a function that calculates the average of all elements in an array of numbers. 


let num = [1,2,3,4,5,6,7,8]

function calculatesAverage(num){
    let total = num.reduce((curr,arr)=>{
         return curr + arr
    },0)
    return total / num.length

}

console.log(calculatesAverage(num))

