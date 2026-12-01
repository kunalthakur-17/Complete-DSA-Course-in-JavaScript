// Write a function that accepts a string and returns the longest word.

function LongestWord(str){
    let s = str.split(" ")
    console.log(s)
    let result  = s[0]

    for(let i of s){
        if(result.length < i.length ){
            result=i
        }
    }
    return result
}
console.log(LongestWord("Write a function that accepts a string and returns the longest word."))
