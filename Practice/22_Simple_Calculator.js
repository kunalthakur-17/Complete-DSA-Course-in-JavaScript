// Write a program to create a simple calculator that performs addition, subtraction, multiplication, and division based on user input

function Simple_Calculator(a,b,op){
    if(op==="+"){return a+b}
    if(op==="-"){return a-b}
    if(op==="/"){return a/b}
    if(op==="*"){return a*b}

}

console.log(Simple_Calculator(30,10,"+"))
console.log(Simple_Calculator(30,10,"-"))
console.log(Simple_Calculator(30,10,"/"))
console.log(Simple_Calculator(30,10,"*"))