function isPalindrome(str){
    let s = str.toLowerCase().replace(/\s+/g,"")

    let start = 0
    let end = s.length-1
    while(start<end){
        if(s[start] !== s[end]) return false
        start++
        end --
    }
    
return true


}
console.log(isPalindrome("A man a plan a canal Panama"))
console.log(isPalindrome("Was it a car or a cat I saw"))
console.log(isPalindrome("no lemon no melon"))
console.log(isPalindrome("madam"))
