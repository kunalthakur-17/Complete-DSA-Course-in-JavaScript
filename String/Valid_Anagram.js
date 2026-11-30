// // Valid Anagram


// let s = "silent"
// let l = "listen"

// function isValidAnagram(s,l){
//     s = s.toLowerCase().replace(/\s+/g,"")
//     l - l.toLowerCase().replace(/\s+/g,"")
//     if(s.length!==l.length)return false
//     let feq = {}
//     for(let ch of s){
//         feq[ch] = (feq[ch] || 0)+1
//     }
//     for(let ch of l){
//         if(!feq[ch]) return false
//         feq[ch]--
//     }
//     return true

// }

// console.log(isValidAnagram(s,l))

// function isValidAnagram(s,l){
//     let feq = {}
//     s = s.toLowerCase().replace(/\+s/g,"")
//     l = l.toLowerCase().replace(/\s+/g,"")
//     if(s.length!==l.length)return false
//     for(let ch of s){
//         feq[ch] = (feq[ch]||0)+1

//     }
//     for(let ch of l){
//         if(!feq[ch])return false
//         feq[ch]--
//     }
// return true
// }

// console.log(isValidAnagram("silent","listenss")) 

function isValidAnagram(s,l){
    s = s.toLowerCase().replace(/\s+g/,"")
    l = l.toLowerCase().replace(/\s+g/,"")
    let feq = {}
    if(l.length !==s.length) return false
    for(let i = 0; i<s.length; i++){
        feq[s[i]] = ( feq[s[i]]||0)+1
    }

    for(let i = 0; i<l.length; i++){
        if(!feq[l[i]]) return false
        feq[l[i]]--
        
    }
    return true
    
}
console.log(isValidAnagram("silent","listen"))