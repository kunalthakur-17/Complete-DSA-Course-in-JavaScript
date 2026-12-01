// Write a program to count the occurrences of a specific character in a string.


let words = "Write a program to count the occurrences of a specific character in a string."

let find = "c"

function findSpecificCharacter(words, find) {
      let str = words.toLowerCase()
    let k = find.toLowerCase()
    let count = 0
       for (let i = 0; i < str.length; i++) {
        if (str[i] === k) {
            count++
        }
    }
    if (count > 0) {
        return count
    } else {
        return "There is no matching character here"
    }
}

console.log(findSpecificCharacter(words, find))