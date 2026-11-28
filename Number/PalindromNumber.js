// check number is a palindrom

// let num = 121
// let orignal = num
// let reveres = 0
// while(num>0){
//     let lastDigits = num %10
//     reveres = reveres *10+lastDigits
//     num = Math.floor(num/10)
// }
// if(reveres===orignal){
//     console.log("Number is a Palindrom")
// }else{
//    console.log("Number is not a Palindrom")
// }

// for prectice  count number

//  let num = 121
//  let count = 0

//  while(num>0){
//     num= Math.floor(num/10)
//     count++
//  }
//  console.log(count)


//  for prectice  reveres number

let num =1234
let revers = 0

while(num>0){
    let lastDigits = num%10
    revers = revers*10+lastDigits
    num = Math.floor(num/10)
}
console.log(revers)


