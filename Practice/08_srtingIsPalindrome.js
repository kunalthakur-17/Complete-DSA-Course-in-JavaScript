// Write a function that checks if a string is a palindrome.

function isPalindrome(str){
let s = str.toLowerCase().replace(/\s+/g, "")
let start = 0
let end = s.length-1
while(start<end){
    if(s[start] !== s[end]){
        return false
    }
    start++
    end--
}
return true
}
console.log(isPalindrome("madam"))
console.log(isPalindrome("mada m"))
console.log(isPalindrome("mada m is a madam"))