// let number = [10,20,30,40,50,60,70,80]
// // length for check how many element in array
// console.log(number.length) // 8

// // indexing

// console.log(number[1]) // 20  a
// console.log(number[3]) // 40
// console.log(number[5]) // 60
// console.log(number[7]) // 80

// // updating element 

// number[8]=90 // [10, 20, 30, 40, 50,60, 70, 80, 90]
// console.log(number)


// find max

// let numbers = [10, 20, 30, 40, 50,60, 70, 80, 90]

// let largest = numbers[0]

// for(let i = 0; i<numbers.length; i++){
//     let num = numbers[i]
//     if(num>largest){
//         largest=num
//     }
// }
// console.log(largest)

// find min

// let numbers = [10, 20, 30, 40, 50,60, 70, 80, 90]

// let smallest = numbers[0]

// for(let i = 0; i<numbers.length; i++){
//     let num = numbers[i]
//     if(num<smallest){
//         smallest=num
//     }
// }
// console.log(smallest)


// count digits in number


// let num = 45678

// let count = 0

// while(num>0){
//     num = Math.floor(num/10)
//     count++
// }
// console.log(count)


// revers a number

// let num = 45678
// let revres = 0

// while(num>0){
//     let lastDigit = num%10
//      revres = revres*10+lastDigit
//     num = Math.floor(num/10)
// }
// console.log(revres)

// Palindrom Number

// let num = 121
// let original = num
// let revers = 0
// while(num >0){
//     let lastDigit = num%10
//     revers = revers* 10 + lastDigit
//     num = Math.floor(num/10)
// }

// if(original===revers){
//     console.log("Palindrom Number")
// }else{
//     console.log("Not Palindrom Number")
// }


// GCD : - Greatest Common Factor


// let a = 12
// let b = 18

// while(b!==0){
//     let remainder = a%b
//     a=b
//     b=remainder
// }

// console.log(a)

let x = 12
let y = 18

let a = x
let b = y

while(b!==0){
    let reminder = a%b
    a=b
    b=reminder
}

let gcd = a

let lcm = (x*y)/gcd
console.log(lcm)



