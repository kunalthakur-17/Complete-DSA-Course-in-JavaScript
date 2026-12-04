// Write a function that finds the sum of all odd numbers in an array.  

let arr = [1,2,3,4,5,6,7,8,9]

function sumOfOddNum(arr){
    let sum = 0
    for(let i = 0 ; i<arr.length; i++){
      
        if(arr[i] %2===1){
            sum += arr[i]
        }

    }
return sum

}
console.log(sumOfOddNum(arr))