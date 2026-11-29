// // revers a array

// let arr = ["Kunal", "Arti", 1,2,3,4,5]
// let start = 0
// let end = arr.length-1

// while(start<end){
//     let temp = arr[start]
//     arr[start] = arr[end]
//     arr[end]=temp
//     start++
//     end--
// }
// console.log(arr)


// let arr = [1,2,3,4,5]

// let start = 0
// let end = arr.length-1

// while(start<end){
//     let temp = arr[start]
//     arr[start]=arr[end]
//     arr[end]=temp
//     start++
//     end--
// }
// console.log(arr)

// pandidrom
// let arr = [1,2,3,2,1]
// let orignal = arr
// let start = 0
// let end = arr.length-1
// while(start<end){
//     let temp = arr[start]
//     arr[start]=arr[end]
//     arr[end]=temp
//     start++
//     end--
// }
// let result = arr===orignal
// console.log(result)


let arr = [1,2,3,2,1]
let orignal = arr
let start = 0
let end = arr.length -1
while(start<end){
    let temp = arr[start]
    arr[start] = arr[end]
    arr[end]= temp
    start++
    end--
}
