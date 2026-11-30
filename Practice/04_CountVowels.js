// Write a program that counts the number of vowels in a given string. 

let name = "Arti"

function countVowels(s){
    let count =0
    let str = s.toLowerCase()
    for(let i of str){
        if(i === "a"|| i==="e"||i === "i"|| i==="o"|| i ==="u"){
            count++
        }
    }
return count
}

console.log(countVowels(name))