// Write a function that capitalizes the first letter of each word in a string.

function CapitalizeWords(str){
    let s = str.split(" ");
    let result = s.map((ele)=>{
        return ele.charAt(0).toUpperCase()+ele.slice(1)
    })
return result.join(" ")
}

console.log(CapitalizeWords("Write a function that capitalizes the first letter of each word in a string."))



function CapitalizeWords2(str){
    let s = str. split(" ")
    let result = s.map((ele)=>{
        return ele.charAt(0).toUpperCase()+ele.slice(1)
    })
    return result.join(" ")
}
console.log(CapitalizeWords2("Write a function that capitalizes the first letter of each word in a string."))