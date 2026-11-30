function FrequencyCount(str){
    let s = str.toLowerCase().replace(/\s+/g,"")
    let feq ={}

    for(let i of s){
        feq[i]= (feq[i]||0)+1
    }
    return feq
}

console.log(FrequencyCount("Banana"))